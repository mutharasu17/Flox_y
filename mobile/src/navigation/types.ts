export type RootStackParamList = {
    Auth: undefined;
    Main: undefined;
    Chat: { conversationId?: string; recipientId?: string; recipientName?: string };
};

export type AuthStackParamList = {
    Login: undefined;
    SignUp: undefined;
    ForgotPassword: undefined;
    ResetPassword: { token: string };
};

export type MainTabParamList = {
    Discover: undefined;
    Sermons: undefined;
    Events: undefined;
    Music: undefined;
    Prayer: undefined;
    Community: undefined;
    Profile: undefined;
};

export type ChatStackParamList = {
    Messages: undefined;
    ChatScreen: { otherUID: string; userName: string };
};
