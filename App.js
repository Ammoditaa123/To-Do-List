import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, StyleSheet, Text, View, TextInput } from 'react-native';
import Task from '../components/Task';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tasksWrapper}>
        <Text styles={styles.sectionTitle}>Today's Tasks</Text>
        <View style={styles.items}>
          <Task task={'Task 1'}/>
          <Task task={'Task 2'}/>
        </View>
      
      </View>
    <KeyboardAvoidingView
      behaviour={Platform.os === "ios" ? "padding" : "height"}
      style={styles.writeTaskWrapper}
    >
      <Text style={styles.input} placeholder={'Write a task'}></Text>
    </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EAED',
    
  },
  tasksWrapper:{
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  sectiontitle:{
    fontSize: 24, 
    fontWeight: 'bold',
  },
  items:{},
});
