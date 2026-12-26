<?php

header("Content-Type: application/json; charset=UTF-8");
header("Cache-Control: no-store");

function sendJson($data, $statusCode = 200)
{
    http_response_code($statusCode);

    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE
    );

    exit;
}

// Load database credentials from outside the public website directory.
$config = require "/etc/arcadiangrove/guestbook.php";

$dbHost = $config["host"];
$dbName = $config["database"];
$dbUser = $config["username"];
$dbPass = $config["password"];

try {
    $dsn = "mysql:host=" . $dbHost
         . ";dbname=" . $dbName
         . ";charset=utf8mb4";

    $pdo = new PDO(
        $dsn,
        $dbUser,
        $dbPass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        ]
    );
} catch (PDOException $error) {
    error_log("Guestbook database connection failed.");

    sendJson(
        ["error" => "The guestbook is temporarily unavailable."],
        500
    );
}

// Return existing entries.
if ($_SERVER["REQUEST_METHOD"] === "GET") {
    if (($_GET["action"] ?? "") !== "list") {
        sendJson(["error" => "Unknown action."], 400);
    }

    try {
        $statement = $pdo->prepare(
            "SELECT name, message, created_at
             FROM guestbook_entries
             ORDER BY id DESC
             LIMIT 100"
        );

        $statement->execute();

        $entries = $statement->fetchAll();

        sendJson($entries);
    } catch (PDOException $error) {
        error_log("Guestbook entries could not be retrieved.");

        sendJson(
            ["error" => "Could not load guestbook entries."],
            500
        );
    }
}

// Accept new entries.
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Allow: GET, POST");

    sendJson(["error" => "Method not allowed."], 405);
}

$name = trim($_POST["name"] ?? "");
$message = trim($_POST["message"] ?? "");

// Validate the submitted fields.
if ($name === "" || $message === "") {
    sendJson(
        ["error" => "Both name and message are required."],
        400
    );
}

if (
    !mb_check_encoding($name, "UTF-8") ||
    !mb_check_encoding($message, "UTF-8")
) {
    sendJson(
        ["error" => "Please submit valid text."],
        400
    );
}

if (mb_strlen($name, "UTF-8") > 50) {
    sendJson(
        ["error" => "Your name must be 50 characters or fewer."],
        400
    );
}

if (mb_strlen($message, "UTF-8") > 3000) {
    sendJson(
        ["error" => "Your message must be 3000 characters or fewer."],
        400
    );
}



















// Allow only one guestbook entry per hour, globally.
$lockName = "arcadiangrove_guestbook_submission";

try {
    $lockStatement = $pdo->prepare(
        "SELECT GET_LOCK(:lock_name, 5)"
    );

    $lockStatement->execute(
        [
            "lock_name" => $lockName
        ]
    );

    $lockAcquired = $lockStatement->fetchColumn();

    if ((int) $lockAcquired !== 1) {
        sendJson(
            [
                "error" => "The guestbook is busy. Please try again."
            ],
            503
        );
    }

    try {
        // Check the most recent guestbook entry.
        $statement = $pdo->query(
            "SELECT created_at
             FROM guestbook_entries
             ORDER BY id DESC
             LIMIT 1"
        );

        $latestEntry = $statement->fetch();

        if ($latestEntry !== false) {
            $lastEntryTime = strtotime(
                $latestEntry["created_at"] . " UTC"
            );

            if ($lastEntryTime === false) {
                sendJson(
                    [
                        "error" => "Could not verify the guestbook cooldown."
                    ],
                    500
                );
            }

            $currentTime = time();
            $timeSinceLastEntry = $currentTime - $lastEntryTime;

            if ($timeSinceLastEntry < 3600) {
                $remainingSeconds = 3600 - $timeSinceLastEntry;

                $remainingMinutes = (int) ceil(
                    $remainingSeconds / 60
                );

                sendJson(
                    [
                        "error" => "Someone has already signed recently. Please try again in about "
                            . $remainingMinutes
                            . " minute(s)."
                    ],
                    429
                );
            }
        }

        // Insert the entry if the cooldown has expired.
        $statement = $pdo->prepare(
            "INSERT INTO guestbook_entries (name, message)
             VALUES (:name, :message)"
        );

        $statement->execute(
            [
                "name" => $name,
                "message" => $message
            ]
        );

        sendJson(
            ["success" => true],
            201
        );
    } finally {
        // Release the lock even if the submission fails.
        $releaseStatement = $pdo->prepare(
            "SELECT RELEASE_LOCK(:lock_name)"
        );

        $releaseStatement->execute(
            [
                "lock_name" => $lockName
            ]
        );
    }
} catch (PDOException $error) {
    error_log("Guestbook entry could not be saved.");

    sendJson(
        [
            "error" => "Could not save your entry. Please try again."
        ],
        500
    );
}






