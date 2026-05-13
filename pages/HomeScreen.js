import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function HomeScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    try {
      const res = await fetch("http://10.1.13.27:8080/api/buildings");

      const json = await res.json();

      console.log("HASIL API:", json);

      setData(json.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("Detail", { item })}
    >
      <Text style={styles.number}>{index + 1}</Text>

      <View>
        <Text style={styles.name}>{item.buildingName}</Text>
        <Text style={styles.desc}>{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.sidebar}>
        <TouchableOpacity style={[styles.menu, styles.active]}>
          <Text style={styles.activeText}>HOME</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menu}
          onPress={() => navigation.navigate("Apart")}
        >
          <Text>RENT</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>In The House Apps</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Detail")}
        >
          <Text style={styles.buttonText}>+ Add Data</Text>
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator size="large" color="blue" />
        ) : (
          <FlatList
            data={data}
            keyExtractor={(item) => item.idBuilding.toString()}
            renderItem={renderItem}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
  },

  sidebar: {
    width: 80,
    borderRightWidth: 1,
  },

  menu: {
    padding: 15,
    borderBottomWidth: 1,
    alignItems: "center",
  },

  active: {
    backgroundColor: "#2FA7D8",
  },

  activeText: {
    color: "white",
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    padding: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    alignSelf: "center",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#BDE3F0",
    padding: 10,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
  },

  card: {
    flexDirection: "row",
    marginBottom: 20,
  },

  number: {
    fontSize: 28,
    fontWeight: "bold",
    marginRight: 15,
  },

  name: {
    fontWeight: "bold",
    textDecorationLine: "underline",
  },

  desc: {
    color: "gray",
    fontStyle: "italic",
  },
});
