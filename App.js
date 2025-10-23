import { StatusBar } from 'expo-status-bar';
import { StyleSheet,  View ,ScrollView} from 'react-native';
//import ScrollViewDemo from './components/ScrollViewDemo';
//import MyPagerView from './components/MyPagerView';
import FrontEnd from './components/FronteEnd';
import Backend from './components/Backend';
import FlatListBasics from "./components/FlatListBasics";
import DeveloperFlatList from './components/DeveloperFlatList';

export default function App() {
  return (
    <View style={styles.container}>
     {/* <Text style={styles.text}>Hi, I am Edgar Lorsch, a web and mobile app developer</Text>
     <ScrollViewDemo/>
     <ScrollView>
      <FrontEnd/>
      <Backend/>
     </ScrollView>
     <FlatListBasics/>*/}
     <DeveloperFlatList/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
   /* alignItems: 'center',
    justifyContent: 'center',*/
    padding:35
  },
  text:{
    fontSize:17,
    color:"black"
  }
});
