# cheerlights-websocket-widgets

A full-page widget that shows the live [CheerLights](https://cheerlights.com) color, read over MQTT on a secure WebSocket.

Demo: [WebSocket Color](https://cheerlights.github.io/cheerlights-websocket-widgets/websocket-color.html)

It connects with [MQTT.js](https://github.com/mqttjs/MQTT.js) to `wss://wss.cheerlights.com/mqtt`, subscribes to the `cheerlights` and `cheerlightsRGB` topics, and fills the page with the current color.
Hovering over it shows the color's name.
Embed it in another page with an `iframe`.

For a page that needs no library at all, use [CheerLights Live](https://github.com/cheerlights/cheerlights-live): the same live color as plain JSON over WebSocket or Server-Sent Events from `wss://wss.cheerlights.com`.

## License

[MIT](LICENSE)
