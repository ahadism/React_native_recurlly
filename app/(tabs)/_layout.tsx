import { Tabs } from "expo-router";
import { tabs } from "../../constants/data";    
import { View } from "react-native";
import {colors, components} from "../../constants/theme";
import clsx from "clsx";
import { Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


const TabBar = components.tabBar;

const TabIcon = ({focused, icon}: TabIconProps) => {
    return (
        <View className="tabs-icon">
            <View 
                className={clsx('tabs-pill', focused && 'tabs-active')}
                style={{
                    backgroundColor: focused ? '#ea7a53' : 'transparent'
                }}
            >
                <Image source={icon} resizeMode="contain" className="tabs-glyph" />
            </View>
        </View>
    );
};

        const Tablayout = () => {
    const insets = useSafeAreaInsets();

        return (


             <Tabs 
             screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: 'absolute',
                    bottom: Math.max(insets.bottom, TabBar.bottomInset ?? 12),
                    height: TabBar.height,
                    marginHorizontal: TabBar.horizontalInset,
                    borderRadius: TabBar.radius,
                    backgroundColor: colors.primary,
                    borderTopWidth: 0,
                    elevation: 0,
                },
                tabBarItemStyle: {
                    paddingVertical: Math.max(0, TabBar.height / 2 - TabBar.iconFrame / 1.6),
                },
                tabBarIconStyle: {
                    width: TabBar.iconFrame,
                    height: TabBar.iconFrame,
                    alignItems: 'center'
                }


                }}>

                 {tabs.map((tab) => (
                        <Tabs.Screen
                key={tab.name}
                name={tab.name}
                options={{
                title: tab.title,
                tabBarIcon: ({focused}) => (
                    <TabIcon focused={focused} icon={tab.icon}/>
                )
            }}/>
                    ))}
                    <Tabs.Screen 
                name="subscriptions/[id]" 
                options={{ href: null }} 
            />
            </Tabs>
        );
}

export default Tablayout;