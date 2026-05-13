import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function DetailScreen({ navigation, route }) {
  const item = route.params?.item;

  const [form, setForm] = useState({
    buildingName: "",
    buildingType: "",
    location: "",
    buildingArea: "",
    price: "",
  });

  useEffect(() => {
    if (item) {
      setForm({
        buildingName: item.buildingName,
        buildingType: item.buildingType,
        location: item.location,
        buildingArea: item.buildingArea?.toString(),
        price: item.price?.toString(),
      });
    }
  }, []);

  const handleChange = (name, value) => {
    let updatedForm = {
      ...form,
      [name]: value,
    };

    if (name === "buildingArea") {
      const numericValue = value.replace(/[^0-9]/g, "");

      updatedForm.buildingArea = numericValue;

      const area = parseInt(numericValue || 0);

      if (updatedForm.buildingType === "Apartment") {
        updatedForm.price = (area * 150000).toString();
      } else if (updatedForm.buildingType === "House") {
        updatedForm.price = (area * 180000).toString();
      } else {
        updatedForm.price = "0";
      }
    }

    if (name === "buildingType") {
      const area = parseInt(updatedForm.buildingArea || 0);

      if (value === "Apartment") {
        updatedForm.price = (area * 150000).toString();
      } else if (value === "House") {
        updatedForm.price = (area * 180000).toString();
      } else {
        updatedForm.price = "0";
      }
    }

    setForm(updatedForm);
  };

  const saveData = async () => {
    try {
      await fetch("http://10.1.13.27:8080/api/buildings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          buildingArea: parseInt(form.buildingArea),
          price: parseInt(form.price),
        }),
      });

      Alert.alert("Success", "Data Added");

      navigation.goBack();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteData = async () => {
    try {
      await fetch(`http://10.1.13.27:8080/api/buildings/${item.idBuilding}`, {
        method: "DELETE",
      });

      Alert.alert("Success", "Data Deleted");

      navigation.goBack();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>⬅</Text>
        </TouchableOpacity>

        <Text style={styles.title}>In The House Apps</Text>
      </View>

      <Text style={styles.label}>Building Name</Text>
      <TextInput
        style={styles.input}
        value={form.buildingName}
        onChangeText={(v) => handleChange("buildingName", v)}
      />

      <Text style={styles.label}>Building Type</Text>
      <TextInput
        style={styles.input}
        value={form.buildingType}
        placeholder="Apartment / House"
        onChangeText={(v) => handleChange("buildingType", v)}
      />

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        value={form.location}
        onChangeText={(v) => handleChange("location", v)}
      />

      <Text style={styles.label}>Building Area</Text>
      <TextInput
        style={styles.input}
        value={form.buildingArea}
        keyboardType="numeric"
        onChangeText={(v) => handleChange("buildingArea", v)}
      />

      <Text style={styles.label}>Price</Text>
      <TextInput
        style={[styles.input, styles.disabledInput]}
        value={form.price}
        editable={false}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.addButton} onPress={saveData}>
          <Text style={styles.buttonText}>+ Add Data</Text>
        </TouchableOpacity>

        {item && (
          <TouchableOpacity style={styles.deleteButton} onPress={deleteData}>
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F2",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  back: {
    fontSize: 28,
    marginRight: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    fontStyle: "italic",
  },

  label: {
    fontWeight: "bold",
    marginBottom: 8,
    marginTop: 10,
    fontSize: 16,
  },

  input: {
    borderWidth: 2,
    borderColor: "#164863",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "white",
  },

  disabledInput: {
    backgroundColor: "#E0E0E0",
    color: "#555",
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  addButton: {
    backgroundColor: "#BDE3F0",
    padding: 12,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "red",
    padding: 12,
    borderRadius: 8,
    width: 120,
    alignItems: "center",
  },

  buttonText: {
    fontWeight: "bold",
  },

  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});
