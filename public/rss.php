<?php
// RSS served through PHP instead of as a static file, matching the sitemap.php
// mechanism. The content stays the build output in rss.xml.
header('Content-Type: application/rss+xml; charset=utf-8');
readfile(__DIR__ . '/rss.xml');
