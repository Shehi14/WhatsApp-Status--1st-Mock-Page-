import {Text, View, Image, StyleSheet} from 'react-native'
import React from 'react'

export default function ImageS({ url, ntext, ttext }: { url: string; ntext: string; ttext: string }) {
    return(
        <View style={styles.rowContainer}>
            <Image style={styles.img} source={{ uri: url }} />
            <View style={styles.columnContainer}>
                <Text style={styles.nametxt}> {ntext} </Text> 
                <Text style={styles.timetxt}> {ttext}</Text>
            </View>
        </View>
        
    )
}

const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
    },

    rowContainer:{
        flexDirection:'row',
        alignItems:'center',
        margin:10,
    },

    img:{
       height:60,
       width: 60,
       borderRadius:100,
       borderColor: '#10c13c',
       borderWidth: 3,
       padding:7
    }, 
    
   columnContainer:{
        flexDirection:'column',
        
        margin:10,
    },

    nametxt:{
      fontSize:18,
       color: '#ffffff',
       textAlign:'left',
    },
    
    timetxt:{
      fontSize:15,
      color: '#828282',
      textAlign:'left',
    },

})