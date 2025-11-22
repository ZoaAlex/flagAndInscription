import CountrieComponent from "@/components/ui/countrieComponent";
import countrieService from "@/services/countries.services";
import { FlashList } from "@shopify/flash-list";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

export default function countrieFlag() {
     const [countries,setCountries] =useState([]);

    useEffect(()=>{
        const fetchcountries = async ()=>{
            const data = await countrieService.getAllCountries();
            setCountries(data);
        }

        fetchcountries();
    },[])
    return (
        <SafeAreaView>
        <View>
            <ScrollView>
             <Text>countrieFlag Screen</Text>

             <FlashList data={countries} 
             renderItem={(country)=>(
                <CountrieComponent item={country.item} />
             )}  keyExtractor={(item,index)=> index.toString()}></FlashList>
             </ScrollView>
        </View>
        </SafeAreaView>
       
    );
}