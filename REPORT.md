# EcoCollect E-Waste Collection Application

## 1. Project Overview

EcoCollect is an Expo/React Native mobile application for registering
electronic waste and requesting collection. The app is designed for Android
devices and supports mobile phones, batteries, computers, and appliances.

## 2. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | The user can register an e-waste item with category and name. |
| FR-02 | The user can enter item quantity. |
| FR-03 | The user can enter a pickup address and preferred date. |
| FR-04 | The user can submit a pickup request. |
| FR-05 | The app creates a unique request ID. |
| FR-06 | The user can view all submitted requests. |
| FR-07 | The app displays Requested, Confirmed, or Collected status. |
| FR-08 | The user can advance a request status. |
| FR-09 | Requests remain available after the app is reopened. |
| FR-10 | The app displays a recycling and impact summary. |

## 3. Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-01 | The interface follows a simple, readable mobile layout. |
| NFR-02 | The app should run on supported Android devices with Expo Go or a build. |
| NFR-03 | Local data operations should complete quickly and without network access. |
| NFR-04 | Form validation should prevent incomplete or invalid requests. |
| NFR-05 | Stored data should remain persistent on the device. |
| NFR-06 | The app should use consistent colors and accessible button targets. |
| NFR-07 | Core request logic should be testable independently of the UI. |

## 4. System and Data Design

The app uses a component-based React Native architecture:

- `App.tsx` contains the UI, navigation state, and local-storage integration.
- `WasteRequest` defines request records.
- `WasteCategory` restricts category values.
- `RequestStatus` controls request lifecycle states.
- AsyncStorage stores serialized request arrays under `@ewaste_requests`.

Request lifecycle:

`Requested -> Confirmed -> Collected`

## 5. User Interface Design

The UI uses a green EcoCollect theme, a three-tab bottom navigation bar,
category chips, form controls, cards, status badges, and a profile/impact
view. Wireframe-style layouts are included in `E_Waste_App_Presentation.pptx`.

## 6. Testing Approach

Unit-level tests validate form rules and test invalid quantities and missing
item names.

Integration-level tests verify that a request can be saved to the mocked
AsyncStorage implementation and loaded again.

## 7. Test Results

| Test level | Tests | Result |
|---|---:|---|
| Unit | 3 | Passed |
| Integration | 1 | Passed |
| TypeScript | 1 compile check | Passed after test type configuration |

See `TEST_REPORT.md` for the detailed recorded test result.

## 8. Android Deployment

1. Install dependencies with `npm install`.
2. Start the app with `npm start`.
3. Open the Expo Go app on an Android device.
4. Scan the QR code or enter the Expo connection details.
5. Alternatively, press `a` in the Expo terminal to open an Android emulator.

## 9. Limitations and Future Enhancements

- Data is stored on one device only.
- Status updates are simulated locally; real operations need a backend.
- A production system can add authentication, geolocation, images, and
  collector assignment.
