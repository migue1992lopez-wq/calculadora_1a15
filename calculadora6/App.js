import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const calcular = () => {
    let n = parseInt(numero);
    if (n > 0) {
      let suma = 0;
      for (let i = 1; i <= n; i++) {
        suma += i;
      }
      let promedio = suma / n;
      setResultado("PROMEDIO = (" + suma + ")/" + n + " = " + promedio);
    } else {
      setResultado("Ingrese un número mayor a 0");
    }
  };

  return (
    <View style={{ marginTop: 100, padding: 20 }}>
      <Text style={{ fontWeight: 'bold' }}>Ejercicio 6: Promedio</Text>
      <Text>Ingrese un número positivo (N > 0)</Text>
      <TextInput
        style={{ borderWidth: 1, marginTop: 10, padding: 5 }}
        keyboardType="numeric"
        onChangeText={setNumero}
      />
      <Button title="Calcular Promedio" onPress={calcular} />
      <Text style={{ marginTop: 20 }}>{resultado}</Text>
    </View>
  );
}