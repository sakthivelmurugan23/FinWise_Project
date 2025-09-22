import { BackLayout } from "@/components/BackLayout";
import { Text, View } from "react-native";

export default function Notification(){

    const  FirstComponent=()=>{
        return(
      <View>
        <Text>
lknclknclnc
        </Text>
      </View>
        )
    }

    const SecondComponent=()=>{
        return(
 <View>
        <Text>
            klncklndncd
        </Text>
      </View>
        )
    }
    return(
            <BackLayout firstComponents={<FirstComponent />} secondComponent={<SecondComponent />} />
        
    )
}