const DORK_LIBRARY = [
  { category: "AI & Computing", templates: [
    { query: "filetype:pdf \"artificial intelligence\" \"confidential\"", desc: "Confidential AI documents" },
    { query: "intitle:\"machine learning\" filetype:ipynb", desc: "Exposed Jupyter notebooks" },
    { query: "filetype:json \"api_key\" OR \"apiKey\"", desc: "Leaked API keys" }
  ]},
  { category: "Login Portals", templates: [
    { query: "inurl:admin intitle:login", desc: "Admin login panels" },
    { query: "inurl:login.php", desc: "PHP login pages" },
    { query: "intitle:\"admin panel\"", desc: "Admin panels" },
    { query: "inurl:wp-admin", desc: "WordPress admin portals" },
    { query: "inurl:phpmyadmin", desc: "Exposed phpMyAdmin" }
  ]},
  { category: "Configuration Files", templates: [
    { query: "filetype:conf intext:password", desc: "Passwords inside config files" },
    { query: "filetype:env DB_PASSWORD", desc: "Environment files with DB passwords" },
    { query: "filetype:ini intext:password", desc: "INI files with credentials" },
    { query: "filetype:yml intext:password", desc: "YAML configs with secrets" }
  ]},
  { category: "Sensitive Documents", templates: [
    { query: "filetype:pdf confidential", desc: "Confidential PDF documents" },
    { query: "filetype:xls \"root\" database", desc: "Database spreadsheet leaks" },
    { query: "filetype:doc intext:password", desc: "Documents containing passwords" }
  ]},
  { category: "Directory Listing", templates: [
    { query: "intitle:\"index of\"", desc: "Open directory listings" },
    { query: "intitle:\"index of\" inurl:backup", desc: "Exposed backup directories" },
    { query: "intitle:\"index of\" inurl:.git", desc: "Exposed .git directories" }
  ]},
  { category: "Error Messages", templates: [
    { query: "intext:\"SQL syntax error\"", desc: "SQL error leaks" },
    { query: "intext:\"Fatal error\"", desc: "PHP fatal errors" },
    { query: "intext:\"Warning: mysql_connect\"", desc: "MySQL connection warnings" }
  ]},
  { category: "Cameras / IoT", templates: [
    { query: "inurl:view/view.shtml", desc: "Open camera views" },
    { query: "intitle:\"Live View\"", desc: "Live camera pages" },
    { query: "inurl:/cgi-bin/mjpg", desc: "IoT MJPEG streams" }
  ]},
  { category: "Cloud Infrastructure", templates: [
    { query: "inurl:s3.amazonaws.com filetype:json", desc: "Open S3 buckets" },
    { query: "filetype:pem private key", desc: "Exposed private keys" },
    { query: "inurl:azure blob storage", desc: "Azure blob storage leaks" }
  ]}
];
