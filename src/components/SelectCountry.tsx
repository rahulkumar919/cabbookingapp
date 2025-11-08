import React, {useState, useMemo, useEffect} from 'react';
import {
  StyleSheet,
  FlatList,
  Modal,
  Image,
} from 'react-native';
import {
  ThemedView,
  ThemedText,
  ThemedTouchable,
  ThemedInput,
} from '@/components/layout/themed/index';

import countries from '@/components/utils/countries.utils'
import { Ionicons } from '@expo/vector-icons';
import { scaleFont, scaleHeight, scaleWidth } from '@/constants/scaling.constant';
import customColors from '@/constants/style.constant';
// import { useAuthUserStore } from '@/shared/store/user.zustand';
import { MaterialIcons } from '@expo/vector-icons';


interface CountrySelectorProps {
  selectedCountry: Country;
  onCountryChange: (country: Country) => void;
  countries?: Country[];
  isVisible: boolean;
  onClose: () => void;
}

export interface Country {
  name: string;
  code?: string;
  dialCode?: string;
  flag?: string;
}

const defaultCountries: Country[] =
  Array.isArray(countries) && countries.length > 0
    ? countries
    : [
        {name: 'United States', code: 'US'},
        {name: 'India', code: 'IN'},
        {name: 'United Kingdom', code: 'GB'},
        {name: 'Canada', code: 'CA'},
      ];

const getFlagUrl = (code: string) =>
  `https://flagcdn.com/w40/${code.toLowerCase()}.png`;

const CountrySelector: React.FC<CountrySelectorProps> = ({
  onCountryChange,
  countries = defaultCountries,
  onClose,
  isVisible,
}) => {
  const validCountries =
    Array.isArray(countries) && countries.length > 0
      ? countries
      : defaultCountries;
  const [searchQuery, setSearchQuery] = useState('');
//   const {user} = useAuthUserStore();

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) {
      return validCountries;
    }
    const lowerCaseQuery = searchQuery.toLowerCase().trim();
    return validCountries.filter(country =>
      country.name.toLowerCase().includes(lowerCaseQuery),
    );
  }, [searchQuery, validCountries]);

  useEffect(() => {
    if (isVisible) {
      setSearchQuery('');
    }
  }, [isVisible]);

//   const handleResetSelection = () => {
//     if (user?.homeCountry) {
//       onCountryChange({
//         name: user.homeCountry,
//         code: '', // You might want to find the proper code
//       });
//     }
//     setSearchQuery('');
//     onClose();
//   };

  function handleSetSelectedCountry(item: Country) {
    onCountryChange(item);
    onClose();
  }

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <Modal
      transparent={true}
      visible={isVisible}
      animationType="slide"
      onRequestClose={onClose}>
      <ThemedTouchable
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={onClose}>
        <ThemedView style={styles.modalContainer}>
          <ThemedText style={styles.modalTitle}>Select Country</ThemedText>

          <ThemedView style={styles.searchContainer}>
            <Ionicons
              name="search"
              size={scaleFont(20)}
              color={customColors.gray600}
              style={styles.searchIcon}
            />
            <ThemedInput
              style={styles.searchInput}
              placeholder="Search by country name"
              value={searchQuery}
              onChangeText={text => setSearchQuery(text)}
              placeholderTextColor={customColors.gray600}
              returnKeyType="search"
              autoCapitalize="none"
            />
            {searchQuery.length > 0 && (
              <ThemedTouchable onPress={clearSearch}>
                <Ionicons
                  name="close-circle"
                  size={scaleFont(20)}
                  color={customColors.gray600}
                />
              </ThemedTouchable>
            )}
          </ThemedView>

          {/* Show reset button only if user has homeCountry */}
          {/* {user?.homeCountry &&
            user.homeCountry.trim() !== '' && (
              <ThemedTouchable
                style={styles.resetButton}
                onPress={handleResetSelection}>
                <ThemedText style={styles.resetText}>
                  Reset to Home Country ({user.homeCountry})
                </ThemedText>
              </ThemedTouchable>
            )} */}

          {filteredCountries.length === 0 ? (
            <ThemedView style={styles.emptyContainer}>
              <ThemedText style={styles.emptyText}>
                {searchQuery
                  ? `No countries found matching "${searchQuery}"`
                  : 'No countries available'}
              </ThemedText>
            </ThemedView>
          ) : (
            <FlatList
              data={filteredCountries}
              keyExtractor={item => item.name}
              renderItem={({item}) => (
                <ThemedTouchable
                  style={styles.countryItem}
                  onPress={() => handleSetSelectedCountry(item)}>
                  <ThemedView style={styles.countryRow}>
                    <Image
                      source={{uri: item.flag || getFlagUrl(item.code ?? '')}}
                      style={styles.flagIcon}
                      onError={() =>
                        console.warn(`Failed to load flag for ${item.code}`)
                      }
                    />
                    <ThemedText style={styles.countryText}>
                      {item.name}
                    </ThemedText>
                  </ThemedView>
                  <MaterialIcons
                    name="chevron-right"
                    size={24}
                    color={customColors.textLightSecondary}
                  />
                </ThemedTouchable>
              )}
              style={styles.flatList}
              showsVerticalScrollIndicator={true}
            />
          )}
        </ThemedView>
      </ThemedTouchable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '100%',
    backgroundColor: customColors.white,
    borderRadius: scaleWidth(20),
    borderBottomRightRadius: scaleWidth(0),
    borderBottomLeftRadius: scaleWidth(0),
    paddingHorizontal: scaleWidth(15),
    paddingTop: scaleHeight(10),
    height: '65%',
  },
  modalTitle: {
    fontSize: scaleFont(18),
    fontWeight: 'bold',
    marginBottom: scaleHeight(10),
    textAlign: 'center',
    color: customColors.textLightPrimary,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: customColors.gray100,
    borderRadius: scaleWidth(10),
    marginBottom: scaleHeight(12),
    paddingHorizontal: scaleWidth(12),
    height: scaleHeight(44),
  },
  searchIcon: {
    marginRight: scaleWidth(8),
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: scaleFont(16),
    color: customColors.textLightPrimary,
  },
  resetButton: {
    alignSelf: 'center',
    paddingVertical: scaleHeight(8),
    paddingHorizontal: scaleWidth(16),
    backgroundColor: customColors.gray200,
    borderRadius: scaleWidth(8),
    marginBottom: scaleHeight(12),
  },
  resetText: {
    fontSize: scaleFont(14),
    color: customColors.textLightPrimary,
    fontWeight: '500',
  },
  flatList: {
    // maxHeight is controlled by modalContainer's maxHeight
  },
  countryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: scaleHeight(12),
    paddingHorizontal: scaleWidth(15),
    borderBottomWidth: 1,
    borderBottomColor: customColors.gray200,
  },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagIcon: {
    width: scaleWidth(20),
    height: scaleHeight(20),
    borderRadius: scaleWidth(12.5),
    marginRight: scaleWidth(5),
  },
  countryText: {
    fontSize: scaleFont(14),
    marginLeft: scaleWidth(10),
    color: customColors.textLightPrimary,
    fontWeight: '500',
  },
  emptyContainer: {
    paddingVertical: scaleHeight(20),
    alignItems: 'center',
  },
  emptyText: {
    fontSize: scaleFont(16),
    color: customColors.gray500,
  },
});

export default CountrySelector;
