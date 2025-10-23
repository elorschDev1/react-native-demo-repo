import {View,FlatList,Text,StyleSheet} from "react-native";
import developerData from "./developerData";


const DeveloperFlatList=()=>{
    return(
        <View style={styles.container}>
            <FlatList data={developerData} renderItem={({item})=> <Text style={styles.text}>Hi, I am {item.devName}, I have specialised in {item.role}</Text> }/>
        </View>
    )
}

export default DeveloperFlatList;
const styles=StyleSheet.create({
    container:{
        flex:1,
        padding:25
        
    },
    text:{
        fontSize:25,
        
    }
});