// The CheerLights color as a full-page widget, over MQTT on a secure WebSocket (wss://wss.cheerlights.com/mqtt).
// MQTT.js reconnects by itself; the widget's link names the current color for hover and screen readers.

const cheerlights_mqtt = {
  url: "wss://wss.cheerlights.com/mqtt",
  topics: ["cheerlights", "cheerlightsRGB"],
  reconnect_ms: 5000,
};

const widget = document.getElementById("widget");
const link = widget.querySelector("a");
const color = { name: null, hex: null };

function show() {
  if (color.hex) widget.style.backgroundColor = color.hex;
  if (color.name) {
    const label = `The CheerLights color is ${color.name}`;
    link.title = label;
    link.setAttribute("aria-label", label);
    document.title = `CheerLights: ${color.name}`;
  }
}

const client = mqtt.connect(cheerlights_mqtt.url, { reconnectPeriod: cheerlights_mqtt.reconnect_ms });

client.on("connect", () => client.subscribe(cheerlights_mqtt.topics));

client.on("message", (topic, message) => {
  const value = message.toString().trim();
  if (topic === "cheerlightsRGB" && /^#[0-9a-f]{6}$/i.test(value)) color.hex = value;
  if (topic === "cheerlights") color.name = value;
  show();
});
