@echo off
title OmniScale Enterprise SaaS Platform
color 0A
echo ==============================================================================
echo                OMNISCALE ENTERPRISE SAAS PLATFORM
echo ==============================================================================
echo.
echo [1] Launching Interactive SaaS UI in default browser...
start demo-ui.html
echo [2] Starting local HTTP static server on port 3000...
echo.
echo URL: http://localhost:3000/demo-ui.html
echo Press Ctrl+C in this window to stop the server.
echo ==============================================================================
python -m http.server 3000
