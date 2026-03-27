import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView } from 'react-native';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let res = "";
    for (let x = 1; x <= 10; x++) {
      let y = (parseInt(a) * x) - (parseInt(b) * x) + parseInt(c);
      res += `X=${x}, Y=${y}\n`;
    }
    setResultado(res);
  };

  return (
    <ScrollView style={{ marginTop: 80, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 11</Text>
      <TextInput placeholder="Coef A" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setA} />
      <TextInput placeholder="Coef B" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setB} />
      <TextInput placeholder="Coef C" style={{ borderWidth: 1, marginTop: 5 }} onChangeText={setC} />
      <Button title="Calcular X(1-10)" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </ScrollView>
  );
}