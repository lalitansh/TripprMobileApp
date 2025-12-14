import { StyleSheet } from "react-native";
import { Colors } from "../../utils/colors";
import { Sizes } from "../../utils/sizes";
import { Fonts } from "../../assets/fonts";

export default StyleSheet.create({
    container: { flex: 1, backgroundColor: 'rgba(98, 143, 197, 0.85)', justifyContent: 'center', alignItems: 'center' },

    logoStyle: { height: Sizes.FindSize(182), width: Sizes.FindSize(177) },

    logoTextStyle: { height: Sizes.FindSize(45), width: Sizes.FindSize(200), marginLeft: Sizes._5 },

    versionText :{fontFamily:Fonts.CabinRegular, fontSize: Sizes._12, color: Colors.White, textAlign : 'center', marginTop: Sizes._12  }
})