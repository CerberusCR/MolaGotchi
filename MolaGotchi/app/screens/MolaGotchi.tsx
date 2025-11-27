import { useState, useEffect } from 'react';
import { View, Text, Button, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [hunger, setHunger] = useState(100);
  const [fun, setFun] = useState(100);
  const [energy, setEnergy] = useState(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setHunger(prev => Math.max(prev - 1, 0));
      setFun(prev => Math.max(prev - 1, 0));
      setEnergy(prev => Math.max(prev - 1, 0));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const isDead = hunger === 0 || fun === 0 || energy === 0;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MolaGotchi 🐟</Text>

      {isDead ? (
        <Text style={styles.dead}>Your Mola has passed away</Text>
      ) : (
        <>
          <Image
            source={require('@/assets/sprites/TempMola.png')}
            style={{ width: width * 0.4, height: width * 0.4 }}
          />
          <View style={styles.stats}>
            <Text>Hunger: {hunger}</Text>
            <Text>Fun: {fun}</Text>
            <Text>Energy: {energy}</Text>
          </View>

          <View style={styles.buttons}>
            <Button title="Feed" onPress={() => setHunger(prev => Math.min(prev + 20, 100))} />
            <Button title="Play" onPress={() => setFun(prev => Math.min(prev + 20, 100))} />
            <Button title="Nap" onPress={() => setEnergy(prev => Math.min(prev + 20, 100))} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9ee7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  stats: { marginVertical: 20 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', width: width * 0.8 },
  dead: { fontSize: 20, color: 'red', textAlign: 'center' },
});
