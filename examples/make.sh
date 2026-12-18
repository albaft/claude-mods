#!/bin/zsh
# Draws the two example pictures from the HTML files, with Google Chrome.
cd "${0:A:h}"
shot() { "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=1000,$2 --screenshot="$PWD/$1.png" "file://${PWD// /%20}/$1.html" 2>/dev/null }
shot answer-layout 722 &
shot clickable-next-steps 560 &
wait
