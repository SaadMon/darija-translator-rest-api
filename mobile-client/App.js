import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';

const API_URL = 'http://192.168.1.1:8080/Translation_war_exploded/api/Translator/translate';

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');

  const translate = async () => {
    setResult('Translating...');
    try {
      const auth = 'Basic ' + btoa('test:test');
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': auth,
        },
        body: JSON.stringify({ text: text }),
      });
      if (!response.ok) {
        setResult('Error: ' + response.status);
        return;
      }
      const data = await response.json();
      setResult(data.translation || data.result || JSON.stringify(data));
    } catch (e) {
      setResult('Network error: ' + e.message);
    }
  };

  return (
      <View style={styles.container}>
        <TextInput
            style={styles.input}
            placeholder="Type English text..."
            value={text}
            onChangeText={setText}
        />
        <Button title="Translate to Darija" onPress={translate} />
        <Text style={styles.result}>{result}</Text>
      </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10 },
  result: { marginTop: 20, fontSize: 16 },
});