// import React, { useState } from 'react';
// import { Button, StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   const [button,setButton] = useState("click me");
//   const [message,setMessage] = useState('');
//   const [integer, setInteger] = useState(0);
//   // const [messages,setMessages] = useState("Button not pressed yet.");
//   // var integer = 0;
//   const handlePress =()=>{
//     // setMessage();
//     setButton("Button Pressed");
//     setInteger(integer + 1);
//     setMessage(`Button pressed ${integer} times`);
//     // Alert.alert("Button Pressed!", messages);
//   }
//   return (
//     <View style={styles.container}>
//       <Text>{message}</Text>
//       <Button title={button} onPress={handlePress} />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

import React, { useState } from "react";
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  const [name, setName] = useState("");
   const [names, setNames] = useState("");           // user ka input
  const [day, setDay] = useState("");
  const [days, setDays] = useState("");
  const [month, setMonth] = useState("");
  const [months, setMonths] = useState("");
  const [year, setYear] = useState("");
  const [years, setYears] = useState("");
  const [current, setNewDate] = useState("");
  const [birthDate, setBirthDate] = useState(0);
  
    
    

  const handleSave = () => {
    setNames(name);
    setDays(day);
    setMonths(month);
    setYears(year);
    const today = new Date();
  const birthDates = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  

    var currentday = today.getDate();
    const currentmonth = today.getMonth() + 1;
    const currentyear = today.getFullYear();
    let age = today.getFullYear() - birthDates.getFullYear();
    // let age = currentyear - parseInt(year);
    
    if (
      today.getMonth() == birthDates.getMonth() && today.getDate() < birthDates.getDate())
    {
      age  = age - 1;
    }
    setNewDate(`${currentday}/${currentmonth}/${currentyear}`);
    setBirthDate(age);
    setName('');
    setDay('');
    setMonth('');
    setYear('');
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
    <View style={styles.container}>
      <View>
        <Text style={styles.h1}>Birthday</Text>
      </View>
      <View>
      <Text style={styles.title}>Enter your name:</Text>
      <View/>
      
      <TextInput
        style={styles.input}
        placeholder="Type your name here"
        value={name}
        onChangeText={text => setName(text)} // live update of state
      />
      </View>
      <View>
      <Text style={styles.title}>day</Text>

      <TextInput
        style={styles.input}
        placeholder="type here"
        value={day}
        onChangeText={text => setDay(text)} // live update of state
      />
      </View>
      <View>
      <Text style={styles.title}>month</Text>

      <TextInput
        style={styles.input}
        placeholder="Type your father name here"
        value={month}
        onChangeText={text => setMonth(text)} // live update of state
      />
      </View>
      <View>
      <Text style={styles.title}>year</Text>

      <TextInput
        style={styles.input}
        placeholder="Type your father name here"
        value={year}
        onChangeText={text => setYear(text)} // live update of state
      />
      </View>
      

      <View style={styles.buttonWrap}>
        <Button title="Save Name" onPress={handleSave} />
      </View>
      <View>
        <Text style={styles.result}>{names ? `Saved name: ${names}` : "No name saved yet"}</Text>
      </View>
      <View>
        <Text style={styles.result}>{days ? `Saved day: ${days}` : "No day saved yet"}</Text>
      </View>
      <View>
        <Text style={styles.result}>{months ? `Saved month: ${months}` : "No month saved yet"}</Text>
      </View>
      <View>
        <Text style={styles.result}>{years ? `Saved year: ${years}` : "No year saved yet"}</Text>
      </View>
      <View>
        <Text style={styles.result}>{`Current date: ${current}`}</Text>
      </View>
      <View>
        <Text style={styles.result}>{`Age: ${birthDate}`}</Text>
      </View>
      
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f7f7f7",
  },
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  buttonWrap: {
    marginBottom: 20,
  },
  result: {
    fontSize: 16,
    color: "#333",
  },
});

