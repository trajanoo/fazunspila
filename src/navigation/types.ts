import { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Inicio: undefined;
  Buscar: undefined;
  Publicar: undefined;
  Mensagens: undefined;
  Perfil: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Onboarding: undefined;
  Tabs: NavigatorScreenParams<TabParamList>;
  ServiceDetail: { serviceId: string };
  Chat: { conversationId: string };
};
