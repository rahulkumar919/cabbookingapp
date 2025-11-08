import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scaleFont, scaleHeight, scaleWidth } from '@/shared/theme/scaling.constant';
import customColors from '@/shared/theme/style.constant';

interface BulletPoint {
  text: string;
}

interface PolicySection {
  heading: string;
  paragraph: string;
  bulletPoints?: BulletPoint[];
}

interface PrivacyPolicyProps {
  lastUpdated: string;
  data: PolicySection[];
}

const RefundContent: React.FC<PrivacyPolicyProps> = ({ lastUpdated, data }) => {
  return (
    <View style={styles.container}>
      {/* Fixed Title */}
      <Text style={styles.title}>Cancellation                   and Refund Policy</Text>

      {/* Reusable “Last Updated” */}
      <Text style={styles.lastUpdated}>Last Updated: {lastUpdated}</Text>

      {/* Policy Sections */}
      {data.map((section, index) => (
        <View key={index} style={styles.sectionContainer}>
          {/* Heading */}
          <Text style={styles.heading}>
            {index + 1}. {section.heading}
          </Text>

          {/* Paragraph */}
          <Text style={styles.paragraph}>{section.paragraph}</Text>

          {/* Optional bullet points */}
          {section.bulletPoints?.map((point, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>{point.text}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

export default RefundContent;

const styles = StyleSheet.create({
  container: {
    backgroundColor: customColors.white,
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(20),
  },
  title: {
    fontSize: scaleFont(30),
    fontFamily: 'Inter-Light',
    fontStyle: 'italic',
    color: '#000',
    textAlign: 'left',
    marginBottom: scaleHeight(10),
  },
  lastUpdated: {
    fontSize: scaleFont(14),
    color: '#666',
    textAlign: 'center',
    marginBottom: scaleHeight(20),
  },
  sectionContainer: {
    marginBottom: scaleHeight(20),
  },
  heading: {
    fontSize: scaleFont(18),
    fontWeight: '600',
    color: '#000',
    marginBottom: scaleHeight(6),
  },
  paragraph: {
    fontSize: scaleFont(15),
    color: '#333',
    lineHeight: scaleHeight(22),
    marginLeft: scaleWidth(10),
    marginBottom: scaleHeight(6),
    textAlign: 'justify',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginLeft: scaleWidth(25),
    marginBottom: scaleHeight(4),
  },
  bullet: {
    fontSize: scaleFont(16),
    color: '#000',
    marginRight: scaleWidth(8),
  },
  bulletText: {
    flex: 1,
    fontSize: scaleFont(15),
    color: '#333',
    flexWrap: 'wrap',
  },
});
