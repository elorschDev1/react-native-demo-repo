import { StyleSheet, Text, View ,Button,Alert} from 'react-native';
const GreetingsPage = () => {
    const handlePress=()=>Alert.alert("Button Clicked")
  return (
  <View style={styles.container}>
    <Text style={styles.text}>This is the greetings page.</Text>
    <Button title='Click Me' onPress={handlePress}/>
  </View>
  )
}

export default GreetingsPage;
const styles=StyleSheet.create({
    container:{
        backgroundColor:"black",
        padding:2,
    },
    text:{
        color:"orange",
        fontSize:25,
        textAlign:"right"
    }
})