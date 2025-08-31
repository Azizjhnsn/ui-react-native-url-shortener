import React, { useState, useEffect } from 'react'
import { 
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  SectionList,
  TouchableOpacity,
  Pressable,
  TouchableHighlight,
  TextInput,
  Button,
  SafeAreaView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  RefreshControl,
} from 'react-native-web';
import { StyleSheet } from 'react-native';
import Products  from '../../utils/Products';

function ProductsList() {
    const [search, setSearch] = useState('');
    const [productsData, setProductsData] = useState([]);

    useEffect(()=>{
        async function fetchProductsData(){
            const res = await Products();
            setProductsData(res)
        }
        fetchProductsData()
    }, [])

    const filteredProds = ()=>{
        return productsData.filter((product)=>(
        search.toLocaleLowerCase().trim() === "" ? true
        :
        product.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
        ))
    }
  return (
    <View>
        <TextInput
        style={{height: 40, borderStyle: 'solid', borderColor: 'black', backgroundColor: 'white', borderWidth: 1, marginBottom: 4}}
        placeholder='Type a product '
        value={search.trim()}
        onChangeText={setSearch}
        />

        <SafeAreaView>
            {
                filteredProds().map((product)=>(
                    <View key={product.id} style={styles.productBox}>
                        <Text>{`Product ${product.name}`}</Text>
                        <Text>{`Price ${product.price}`}</Text>
                        <Text>{`Category ${product.category}`}</Text>
                    </View>
                ))
                
            }
        </SafeAreaView>

    </View>
  )
}

const styles = StyleSheet.create({
    productBox: {borderStyle: 'solid', borderColor: 'blue', borderWidth: 1, backgroundColor: 'white', marginBottom: 4}
})
export default ProductsList