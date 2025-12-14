import React, { FC, useEffect } from 'react';
import { Text, View } from "react-native";
import styles from './styles';
import { iIntroScreen } from '../../utils/types';
import { globalStyles } from '../../utils/globalStyles';
import { ImageBackground } from 'react-native';
import { Icons } from '../../assets/icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Sizes } from '../../utils/sizes';

const { container, logoStyle, logoTextStyle, versionText } = styles;

const IntroScreen: FC<iIntroScreen> = ({ navigation: { replace } }) => {
    const { bottom } = useSafeAreaInsets();

    

    return (
        <View style={container}>
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <View style={[globalStyles.flexRow, { alignItems: 'flex-end' }]}>
                    <ImageBackground source={Icons.logo} resizeMode='contain' style={logoStyle} />
                </View>
            </View>
            <Text style={[versionText, { marginBottom: bottom === 0 ? Sizes._5 : bottom }]}>Version 1.0.0</Text>
        </View>
    )
}

export default IntroScreen;