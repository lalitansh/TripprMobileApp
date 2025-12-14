import { StyleSheet } from "react-native";
import { Fonts } from "../assets/fonts";
import { Sizes } from "./sizes";
import { Colors } from "./colors";

export const globalStyles = StyleSheet.create({
    flexRowBetween : { flexDirection : 'row', alignItems:'center', justifyContent:"space-between"},

    flexRow : { flexDirection : 'row', alignItems:'center'},

    flexRowStart : { flexDirection : 'row', alignItems:'flex-start'},

    shadow : { shadowColor : 'rgba(0,0,0,0.12)', shadowOffset:{ height :4, width : 0}, shadowOpacity : 1, shadowRadius : 24, elevation: 24},

    shadow_16_4 :{shadowColor : 'rgba(0,0,0,0.08)', shadowOffset:{ height :4, width : 0}, shadowOpacity : 1, shadowRadius : 16, elevation: 16 },

    shadow_15_2 :{shadowColor : 'rgba(0, 0, 0, 0.25)', shadowOffset:{ height :2, width : 0}, shadowOpacity : 1, shadowRadius : 15, elevation: 15 },

    errorText:{ fontFamily: Fonts.CabinRegular, fontSize: Sizes._14, color : Colors.ForgetRed, marginTop : Sizes.FindSize(2)},

})