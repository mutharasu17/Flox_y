export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    Chat: { conversationId?: string; recipientId?: string; recipientName?: string };
};

export type AuthStackParamList = {
    Onboarding: undefined;
    Login: undefined;
    SignUp: undefined;
    ForgotPassword: undefined;
    ResetPassword: { token: string };
    VerifyEmail: { token: string; status: string };
};

export type MainTabParamList = {
    Home: undefined;
    Calendar: undefined;
    Community: undefined;
    Notification: undefined;
    Profile: undefined;
};

export type ProfileStackParamList = {
    ProfileMain: undefined;
    EditProfile: undefined;
};

export type ChatStackParamList = {
    Messages: undefined;
    ChatScreen: { otherUID: string; userName: string };
};
