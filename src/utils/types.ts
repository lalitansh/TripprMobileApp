import { DrawerNavigationProp } from "@react-navigation/drawer";
import { DrawerDescriptorMap, DrawerNavigationHelpers } from "@react-navigation/drawer/lib/typescript/src/types";
import { DrawerNavigationState, ParamListBase } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack"
import { KeyboardTypeOptions } from "react-native";

export interface iSalesButton {
    secondary?: boolean;
    style?: any;
    label: string;
    onPress: () => void;
    isLoading?: boolean;
    labelStyle? : any
}

export interface iShopkeeperButton {
    secondary?: boolean;
    style?: any;
    label: string;
    onPress: () => void;
    isLoading?: boolean;
    inactive? : boolean;
    disabled? : boolean
}

export interface iIntroScreen {
    navigation: StackNavigationProp<any>;
}

export interface iSalesLogin {
    navigation: StackNavigationProp<any>;
}

export interface iShopkeeperLogin {
    navigation: StackNavigationProp<any>;
}

export interface iSalesForgotPassword {
    navigation: StackNavigationProp<any>;
}

export interface iShopkeeperForgotPassword {
    navigation: StackNavigationProp<any>;
}

export interface iSalesResetPassword {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iShopkeeperResetPassword {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iShopkeeperForgotPassword {
    navigation: StackNavigationProp<any>;
}

export interface iSalesDashboard {
    navigation: DrawerNavigationProp<any>;
}

export interface iShopkeeperDashboard {
    navigation: DrawerNavigationProp<any>;
}

export interface iSalesChangePassword {
    navigation: StackNavigationProp<any>;
}

export interface iSalesSetting {
    navigation: StackNavigationProp<any>;
}

export interface iSalesTimesheet {
    navigation: DrawerNavigationProp<any>;
}

export interface iAddTimesheet {
    navigation: StackNavigationProp<any>;
}

export interface iShopkeeperAddCustomer {
    navigation: StackNavigationProp<any>;
}

export interface iSalesInput {
    label: string;
    style?: any;
    placeholder: string;
    secureTextEntry?: boolean;
    handleSecureTextEntry?: () => void;
    isPassword?: boolean;
    value: string;
    onChangeText: (text: string) => void;
    keyboardType?: KeyboardTypeOptions;
    disabled? : boolean;
    onBlur? : () => void;
    multiline? : boolean;
    autoFocus? : boolean;
    autoCapitalize? : "sentences" | "characters"
}

export interface iCheckBox {
    checked: boolean;
    handleCheck: () => void;
    disabled? : boolean
}

export interface iRetailCard {
    onPress: () => void;
    item : any
}

export interface iCustomerCard {
    onPress: () => void;
    item : any;
    navigate : any;
    addPoint : () => void;
}

export interface iTimeSheetCard {
    item : any
}

export interface iRetailProfile {
    onPress: () => void;
    item : any
}

export interface iRetailDetail {
    navigation: StackNavigationProp<any>;
    route : { params : any}
}

export interface iPlanDetail {
    navigation: DrawerNavigationProp<any>;
}

export interface iAddRetails {
    navigation: StackNavigationProp<any>
}

export interface iRegistrationAddRetail {
    navigation: StackNavigationProp<any>;
    route : any
}

export interface iHeaderWithImage {
    navigation: StackNavigationProp<any>;
    label: string;
    subLabel? : string;
    withImage?: boolean;
    isEditable? : boolean;
    backToDetail? : () => void
}

export interface iSeeAllRetails {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iRetailers {
    navigation: StackNavigationProp<any>;
}

export interface iTermsCondition {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iAboutUs {
    navigation: DrawerNavigationProp<any>;
}

export interface iContactUs {
    navigation: DrawerNavigationProp<any>;
}

export interface iSeeAllCustomers {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iTermsConditionFullScreen {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iSMSHistory {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iCustomers {
    navigation: StackNavigationProp<any>;
}

export interface iPointHistory {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iRedeemHistory {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

export interface iAddPoints {
    navigation: DrawerNavigationProp<any>;
}

export interface iRetailerRegistration {
    navigation: DrawerNavigationProp<any>;
}

export interface iRedeemPoints {
    navigation: DrawerNavigationProp<any>;
}

export interface iHorizontalRetailCard {
    item : any;
    onPress : ()=> void
}

export interface iDeactivateRetailCard {
    item : any;
    onPress : ()=> void
}

export interface iSeeAllActiveRetails {
    navigation: StackNavigationProp<any>;
    route : { params : any }
}

type dropDownItem = {
    label: string,
    value: string
}

export interface iDropDown {
    label: string;
    data: dropDownItem[];
    style?: any;
    onSelect: (value: any) => void;
    placeholder: string;
    value? : string;
    disabled? : boolean
}

export interface iSalesPersonAttendence {
    navigation: StackNavigationProp<any>;
    route : { params : any}
}

export interface iChooseImage {
    visible: boolean;
    openCamera: () => void,
    openGallery: () => void,
    onBackdropPress: () => void
}

export interface iFullScreenSpinner {
    visible : boolean
}

export interface iSalesEditProfile {
    navigation : StackNavigationProp<any>
}

export interface iShopkeeperEditProfile {
    navigation : StackNavigationProp<any>
}

export interface iCustomShopkeeperDrawer {
    state: DrawerNavigationState<ParamListBase>;
    navigation: DrawerNavigationHelpers;
    descriptors: DrawerDescriptorMap
}

export interface iCustomSalesDrawer {
    state: DrawerNavigationState<ParamListBase>;
    navigation: DrawerNavigationHelpers;
    descriptors: DrawerDescriptorMap
}

export interface iSalesVerifyOtp {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iActiveRetailVerifyOTP {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iSalesForgotPasswordVerifyOtp {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iShopkeeperForgotPasswordVerifyOtp {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iRegisterRetailerOTP {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iShopkeeperAddCustomerVerifyOTP {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iShopkeeperRedeemPointVerifyOTP {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iSupport {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iSupportHistory {
    navigation : StackNavigationProp<any>;
    route : { params : any }
}

export interface iSMSLimitReached {
    visible : boolean;
    message : string;
    closeModal : () => void
}

export interface iViewSMSHistory {
    visible : boolean;
    message : any;
    closeModal : () => void
}