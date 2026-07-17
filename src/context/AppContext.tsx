import React, { createContext, useContext, useMemo, useState } from 'react';
import { conversations as seedConversations, currentUser, services as seedServices } from '../data/mock';
import * as api from '../services/api';
import { AuthUser } from '../services/api';
import { Conversation, Role, Service, User } from '../types';

interface NewServiceInput {
  title: string;
  description: string;
  categoryId: string;
  price: number;
  negotiable: boolean;
  deadline: string;
  location: string;
}

interface AppState {
  role: Role;
  setRole: (r: Role) => void;
  authUser: AuthUser | null;
  token: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  user: User;
  services: Service[];
  addService: (input: NewServiceInput) => void;
  conversations: Conversation[];
  sendMessage: (conversationId: string, text: string) => void;
  toggleSkill: (skill: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('trabalhador');
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User>(currentUser);

  function handleAuth({ token, user: logged }: api.AuthResponse) {
    setToken(token);
    setAuthUser(logged);
    setUser((prev) => ({ ...prev, id: logged.id, name: logged.name }));
  }

  async function signIn(email: string, password: string) {
    handleAuth(await api.login(email, password));
  }

  async function signUp(name: string, email: string, password: string) {
    handleAuth(await api.register(name, email, password));
  }

  function signOut() {
    setToken(null);
    setAuthUser(null);
    setUser(currentUser);
  }
  const [services, setServices] = useState<Service[]>(seedServices);
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);

  function addService(input: NewServiceInput) {
    const newService: Service = {
      id: `s-${Date.now()}`,
      ...input,
      distanceKm: 0,
      createdAt: 'agora',
      owner: user,
      status: 'aberto',
    };
    setServices((prev) => [newService, ...prev]);
  }

  function sendMessage(conversationId: string, text: string) {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: text,
              lastTime: 'agora',
              unread: 0,
              messages: [
                ...c.messages,
                { id: `m-${Date.now()}`, fromMe: true, text, time: 'agora' },
              ],
            }
          : c
      )
    );
  }

  function toggleSkill(skill: string) {
    setUser((prev) => {
      const skills = prev.skills ?? [];
      const exists = skills.includes(skill);
      return {
        ...prev,
        skills: exists ? skills.filter((s) => s !== skill) : [...skills, skill],
      };
    });
  }

  const value = useMemo(
    () => ({
      role,
      setRole,
      authUser,
      token,
      signIn,
      signUp,
      signOut,
      user,
      services,
      addService,
      conversations,
      sendMessage,
      toggleSkill,
    }),
    [role, authUser, token, user, services, conversations]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser usado dentro de AppProvider');
  return ctx;
}
