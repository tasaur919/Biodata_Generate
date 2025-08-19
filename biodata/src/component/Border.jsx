const Border = ({ children }) => (
  <View
    style={{
      border: "2px solid pink",
      padding: 10,
      marginBottom: 15,
    }}
  >
    {/* Top Border */}
    <Text style={{ textAlign: "center" }}>
      {Array(20).fill("🌸").join(" ")}
    </Text>

    {/* Content with side borders */}
    <View style={{ flexDirection: "row" }}>
      <Text>🌸 </Text>
      <View style={{ flex: 1 }}>{children}</View>
      <Text> 🌸</Text>
    </View>

    {/* Bottom Border */}
    <Text style={{ textAlign: "center" }}>
      {Array(20).fill("🌸").join(" ")}
    </Text>
  </View>
);