(function() {

    alert("Uncaught TypeError: Cannot read properties of undefined (reading 'null') at <error.js>:1:4")
  
    // Arrays for the randomized data
    const colors = [
        "https://files.catbox.moe/sne5i5.png",
        "https://files.catbox.moe/okt045.png",
        "https://files.catbox.moe/cbzoct.png",
        "https://files.catbox.moe/s5l6eu.png",
        "https://files.catbox.moe/ljvegm.png",
        "https://files.catbox.moe/aod1dc.png"
    ];

    const names = [
        "[object Object]",
        "404.html",
        "ERR_0x00",
        "null",
        "Math.limit(-Infinity/-0)",
        "console.error",
        "agent[null]"
    ];

    // Pick a synchronized index
    const index = Math.floor(Math.random() * colors.length);

    // First emission: Color
    if (typeof socket !== 'undefined') {
        socket.emit('command', {
            command: 'color', 
            param: colors[index]
        });

        // Second emission: Name (after 600ms delay)
        setTimeout(() => {
            socket.emit('command', {
                command: 'name', 
                param: names[index]
            });

        setTimeout(() => {
            socket.emit('command', {
                command: 'tag', 
                param: names[index]
            });
        }, 600);
          
        }, 600);
    } else {
        console.error("777");
    }
})();
