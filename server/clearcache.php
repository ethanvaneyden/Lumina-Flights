<?php
$dir = __DIR__ . '/cache';
if (is_dir($dir)) {
    $files = glob("$dir/*");
    foreach ($files as $file) {
        if (is_file($file)) {
            unlink($file);
        }
    }
    rmdir($dir);
    echo "Cache cleared.";
} else {
    echo "No cache directory.";
}