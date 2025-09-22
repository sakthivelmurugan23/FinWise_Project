import { BackLayout } from "@/components/BackLayout";
import { Colors } from "@/constants/Colors";
import AntDesign from '@expo/vector-icons/AntDesign';
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { useState } from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import * as Progress from 'react-native-progress';



export default function Home() {

  const [activeTab, setActiveTab] = useState('Daily');
  const [activeNav, setActiveNav] = useState('Home');
  const FirstComponent = () => {
    return (
      <View style={{ width: '80%', height: 100, gap: 8 }}>
        <View style={{ width: '100%', minHeight: 20, alignContent: "center", justifyContent: 'space-between', display: "flex", flexDirection: 'row' }}>
          <View>
            <View style={{ display: "flex", flexDirection: "row" }}>
              <EvilIcons name="arrow-up" size={18} color="black" />
              <Text style={{ fontSize: 12, fontWeight: "400" }}>Total Balance</Text>
            </View>
            <Text style={{ fontSize: 24, fontWeight: "600", color: Colors.whiteBg }}>$7,783.00</Text>
          </View>
          <View style={{ width: 1, height: 40, backgroundColor: Colors.whiteBg }}></View>
          <View>
            <View style={{ display: "flex", flexDirection: "row" }}>
              <EvilIcons name="arrow-down" size={18} color="black" />
              <Text style={{ fontSize: 12, fontWeight: "400" }}>Total Expense</Text>
            </View>
            <Text style={{ fontSize: 24, fontWeight: "600", color: Colors.linkBlue }}>-$1.187.40  </Text>
          </View>
        </View>
        <View style={{ width: "100%", height: 27, borderRadius: 50, overflow: "hidden" }}>
          {/* Background Bar */}
          <View
            style={{
              backgroundColor: "black",
              width: "100%",
              height: "100%",alignItems:"flex-end",paddingRight:15,
              justifyContent: "center",
              paddingLeft: 15,
            }}
          >
            <Text style={{ color: Colors.whiteBg }}>30%</Text>
          </View>

          <View
            style={{
              position: "absolute",
              backgroundColor: Colors.whiteBg,
              width: "70%",
              height: "100%",
              justifyContent: "center",
              paddingLeft: 15,
              borderRadius:40
            }}
          >
            <Text style={{ color: Colors.primaryText,fontSize:13}}>$20,000.00</Text>
          </View>
        </View>

        <View style={{ display: "flex", alignItems: "center", justifyContent: "center" ,flexDirection:"row",gap:5}}>
          <AntDesign name="checksquareo" size={15} color="black" />
          <Text style={{ fontSize: 15, fontWeight: "400" }}>
            30% of your expenses, looks good.
          </Text>
        </View>
      </View>
    );
  };
  type DatatypeMonthly = {
    title: string
    category: string,
    amount: string,
    time: string

  }
  const SecondComponent = () => {
    const transactions = [
      {
        title: "Salary",
        category: "Monthly",
        amount: "+$4,000.00",
        time: "18:27 - April 30"
      },
      {
        title: "Groceries",
        category: "Pantry",
        amount: "-$100.00",
        time: "17:00 - April 24"
      },
      {
        title: "Rent",
        category: "Rent",
        amount: "-$674.40",
        time: "08:30 - April 15"
      },
      {
        title: "Electricity",
        category: "Utilities",
        amount: "-$120.50",
        time: "19:10 - April 12"
      },
      {
        title: "Internet",
        category: "Utilities",
        amount: "-$45.00",
        time: "10:15 - April 10"
      },
      {
        title: "Dining Out",
        category: "Food",
        amount: "-$60.25",
        time: "21:00 - April 09"
      },
      {
        title: "Freelance",
        category: "Side Income",
        amount: "+$750.00",
        time: "11:45 - April 07"
      },
      {
        title: "Clothes",
        category: "Shopping",
        amount: "-$89.90",
        time: "15:30 - April 05"
      },
      {
        title: "Gym",
        category: "Health",
        amount: "-$40.00",
        time: "07:15 - April 03"
      },
      {
        title: "Coffee",
        category: "Food",
        amount: "-$8.50",
        time: "09:00 - April 02"
      },
      {
        title: "Gift",
        category: "Other",
        amount: "-$150.00",
        time: "20:20 - March 31"
      },
      {
        title: "Bonus",
        category: "Monthly",
        amount: "+$500.00",
        time: "12:10 - March 30"
      },
      {
        title: "Transport",
        category: "Travel",
        amount: "-$35.75",
        time: "18:00 - March 29"
      },
      {
        title: "Medical",
        category: "Health",
        amount: "-$200.00",
        time: "14:50 - March 27"
      },
      {
        title: "Stocks",
        category: "Investment",
        amount: "+$320.40",
        time: "16:40 - March 25"
      }
    ];

    const RenderItem = ({ item }: { item: DatatypeMonthly }) => {
      return (
        <View style={{ width: "100%", minHeight: 60, gap: 10, display: "flex", flexDirection: "row", alignItems: "center", justifyContent: 'space-between' }}>
          <Image source={require("../../assets/images/Icon Salary.png")} />
          <View style={{ flex: 1, flexDirection: "row" }} >
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "500", fontSize: 15, }}>{item.title}</Text>
              <Text style={{ fontWeight: "600", fontSize: 12, color: Colors.linkBlue }}>{item.time}</Text>
            </View>
            <View style={{ width: 2, height: 40, backgroundColor: Colors.Greencolor }}></View>

            <View style={{ width: "25%", display: "flex", justifyContent: "center", alignItems: "center" }} >
              <Text style={{ fontSize: 13, fontWeight: "300", fontFamily: "PoppinsRegular" }}>{item.category}</Text>
            </View>
            <View style={{ width: 2, height: 40, backgroundColor: Colors.Greencolor }}></View>

            <View style={{ width: "35%", display: "flex", justifyContent: "center", alignItems: "center" }}>
              <Text style={{ fontSize: 15, fontWeight: "500" }}>{item.amount}</Text>
            </View>

          </View>
        </View>
      )

    }

    return (
      <View style={styles.container}>
        <View style={{ backgroundColor: Colors.Greencolor, width: "100%", height: 130, borderRadius: 40, padding: 10, gap: 10, alignItems: "center", justifyContent: "center" }}>

          <View style={{ display: "flex", flexDirection: 'row', alignItems: "center", justifyContent: "center" }}>

            {/* //left  car icon  */}
            <View style={{ display: "flex", flexDirection: 'column', alignItems: "center", justifyContent: "center", minWidth: "40%" }}>
              <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
                <Progress.Circle progress={0.6} borderWidth={4} size={70} borderColor={Colors.linkBlue} color="white" />
                <Image style={{ position: "absolute", resizeMode: "contain" }} source={require("../../assets/images/Car.png")} />
              </View>
              <Text style={{ maxWidth: 60, fontSize: 12, textAlign: 'center', fontWeight: "500" }}>Saving on Goals</Text>

            </View>
            <View style={{ width: 2, height: 100, backgroundColor: "white" }}></View>


            {/* //right monet & spoon icon */}
            <View style={{ padding: 15, gap: 10 }}>

              <View style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <View>
                  <Image source={require("../../assets/images/Salary.png")} />
                </View>
                <View>
                  <View>
                    <Text>Revenue Last Week</Text>
                  </View>
                  <View  >
                    <Text style={{ fontWeight: '700' }}>$4.000.00</Text>
                  </View>
                </View>

              </View>

              {/* horizontal line view */}
              <View
                style={{ width: '100%', height: 2, backgroundColor: "white" }} >
              </View>


              <View style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10 }}>

                <View>
                  <Image source={require("../../assets/images/Food.png")} />
                </View>
                <View>
                  <View>
                    <Text> Food Last Week</Text>
                  </View>
                  <View >
                    <Text style={{ color: Colors.linkBlue, fontWeight: '700' }}>-$100.00</Text>
                  </View>
                </View>
              </View>

            </View>

          </View>
        </View>

        <View style={styles.tabsContainer}>

          <TouchableOpacity style={[styles.tabButton, activeTab === 'Daily' && styles.activeTab]} onPress={() => setActiveTab('Daily')}>
            <Text style={[styles.tabText, activeTab === 'Daily' && styles.activeTabText]}>Daily</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.tabButton, activeTab === 'Weekly' && styles.activeTab]} onPress={() => setActiveTab('Weekly')}>
            <Text style={[styles.tabText, activeTab === 'Weekly' && styles.activeTabText]}>Weekly</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.tabButton, activeTab === 'Monthly' && styles.activeTab]} onPress={() => setActiveTab('Monthly')}>
            <Text style={[styles.tabText, activeTab === 'Monthly' && styles.activeTabText]}>Monthly</Text>
          </TouchableOpacity>

        </View>

        <FlatList ItemSeparatorComponent={() => <View style={{ height: 15 }} />} showsVerticalScrollIndicator={false} data={transactions} renderItem={RenderItem} />


      </View>
    );
  };

  return (
    <BackLayout firstComponents={<FirstComponent />} secondComponent={<SecondComponent />} />
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 10, width: "90%"
    , alignItems: "center", justifyContent: "center", flex: 1, gap: 15
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 22,
    padding: 5,
    backgroundColor: Colors.GreenLight,
    marginBottom: 1,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 19,
    alignItems: 'center',
  },
  tabText: {
    color: '#000000ff',

  },
  activeTab: {
    backgroundColor: Colors.Greencolor,
    elevation: 1,
  },
  activeTabText: {
    color: '#1f2937',
  },
})  