import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Line, G } from 'react-native-svg';
import { colors } from '../theme/colors';
import { Gender } from '../types';

interface BodyDiagramProps {
  gender: Gender;
  skinTone: string;
  highlightedPart?: string;
}

export const BodyDiagram: React.FC<BodyDiagramProps> = ({
  gender,
  skinTone,
  highlightedPart,
}) => {
  return (
    <View style={styles.container}>
      <Svg width={200} height={400} viewBox="0 0 200 400">
        <G>
          <Circle cx={100} cy={40} r={25} fill={skinTone} stroke={colors.primary} strokeWidth={2} />
          
          <Path
            d="M 100 65 L 100 180"
            stroke={colors.primary}
            strokeWidth={2}
            fill="none"
          />
          
          <Path
            d="M 100 90 L 60 140 L 60 200"
            stroke={colors.primary}
            strokeWidth={2}
            fill="none"
          />
          <Path
            d="M 100 90 L 140 140 L 140 200"
            stroke={colors.primary}
            strokeWidth={2}
            fill="none"
          />
          
          <Path
            d="M 100 180 L 80 280 L 75 380"
            stroke={colors.primary}
            strokeWidth={2}
            fill="none"
          />
          <Path
            d="M 100 180 L 120 280 L 125 380"
            stroke={colors.primary}
            strokeWidth={2}
            fill="none"
          />
          
          <Line
            x1={75}
            y1={40}
            x2={125}
            y2={40}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={85}
            y1={65}
            x2={115}
            y2={65}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={70}
            y1={100}
            x2={130}
            y2={100}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={80}
            y1={140}
            x2={120}
            y2={140}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={85}
            y1={180}
            x2={115}
            y2={180}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={70}
            y1={240}
            x2={110}
            y2={240}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={65}
            y1={320}
            x2={95}
            y2={320}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
          
          <Line
            x1={60}
            y1={380}
            x2={90}
            y2={380}
            stroke="#FF0000"
            strokeWidth={1}
            strokeDasharray="3,3"
          />
        </G>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});
