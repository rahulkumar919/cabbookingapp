#!/bin/bash

echo "Creating new directory structure..."
mkdir -p src/api src/assets/images src/components src/navigation src/screens src/store src/theme src/utils

echo "Moving files..."

# Helper function to move files if they exist
move_file() {
  if [ -f "$1" ]; then
    git mv "$1" "$2"
  else
    echo "Skipping move: $1 not found."
  fi
}

# Move App.tsx into src
move_file App.tsx src/App.tsx

# Move assets into the new images subfolder
if ls src/assets/*.png 1> /dev/null 2>&1; then
    git mv src/assets/*.png src/assets/images/
else
    echo "No .png files found in src/assets to move."
fi

if ls src/assets/*.jpeg 1> /dev/null 2>&1; then
    git mv src/assets/*.jpeg src/assets/images/
else
    echo "No .jpeg files found in src/assets to move."
fi


# Move reusable components
move_file src/components/common/SelectCountry.tsx src/components/
move_file src/components/layout/container/SafeAreaWrapper.tsx src/components/
if [ -d "src/components/layout/themed" ]; then
    git mv src/components/layout/themed src/components/
else
    echo "Skipping move: src/components/layout/themed not found."
fi


# Move screens to the top-level screens directory
move_file src/screens/Auth/screens/OtpScreen.tsx src/screens/
move_file src/screens/Auth/screens/Signup.tsx src/screens/
move_file src/screens/Home/HomeScreen.tsx src/screens/

# Move navigation
move_file src/navigation/AppNavigator.tsx src/navigation/

# Organize utils and constants
move_file src/components/utils/countries.utils.ts src/utils/
move_file src/components/utils/helper.utils.ts src/utils/
move_file src/constants/scaling.constant.ts src/theme/
move_file src/constants/style.constant.ts src/theme/

# Move type definitions
move_file src/types/countrytypes.ts src/store/

echo "Creating placeholder files..."
# --- Create placeholder files for your new architecture ---

# API files
touch src/api/client.ts
touch src/api/mock.ts
touch src/api/endpoints.ts

# New simplified atomic components
touch src/components/Button.tsx
touch src/components/Input.tsx
touch src/components/Card.tsx
touch src/components/Text.tsx
touch src/components/Picker.tsx

# New screens
touch src/screens/SplashScreen.tsx
touch src/screens/LoginScreen.tsx
touch src/screens/SearchResultsScreen.tsx
touch src/screens/BookingDetailsScreen.tsx
touch src/screens/PaymentScreen.tsx
touch src/screens/ConfirmationScreen.tsx
touch src/screens/ProfileScreen.tsx

# Redux store files
touch src/store/authSlice.ts
touch src/store/bookingSlice.ts
touch src/store/store.ts

# Theme index
touch src/theme/index.ts

# New utils
touch src/utils/validation.ts
touch src/utils/formatter.ts

echo "✅ New folder structure created and files moved."
echo "➡️ Next steps:"
echo "1. Check 'git status' to see the changes."
echo "2. Update the import paths in your files to reflect the new locations."
echo "3. Commit the changes to your repository."