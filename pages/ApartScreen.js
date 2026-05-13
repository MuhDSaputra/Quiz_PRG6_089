import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ApartScreen({ navigation }) {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const res = await fetch(
        "http://10.1.13.27:8080/api/buildings/type/apartment",
      );

      const json = await res.json();

      console.log("HASIL API:", json);
      setData(json.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.sidebar}>
        <TouchableOpacity
          style={styles.menu}
          onPress={() => navigation.navigate("Home")}
        >
          <Text>HOME</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.menu, styles.active]}>
          <Text style={styles.activeText}>RENT</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>In The House Apps</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item.idBuilding.toString()}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("Detail", { item })}
            >
              <Text style={styles.number}>{index + 1}</Text>

              <View>
                <Text style={styles.name}>{item.buildingName}</Text>
                <Text style={styles.desc}>{item.location}</Text>
              </View>
            </TouchableOpacity>
          )}
        />

        <View style={styles.bottomButton}>
          <TouchableOpacity style={styles.smallButton}>
            <Text>Apart</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.smallButton}
            onPress={() => navigation.navigate("House")}
          >
            <Text>House</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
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
    fontWeight: "bold",
    fontSize: 18,
    alignSelf: "center",
    marginBottom: 20,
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

  bottomButton: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  smallButton: {
    backgroundColor: "#BDE3F0",
    padding: 10,
    borderRadius: 8,
    width: 80,
    alignItems: "center",
  },
});
