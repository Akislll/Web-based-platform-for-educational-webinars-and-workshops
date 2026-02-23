import { createContext, useContext, useState, useEffect } from 'react';
import { generateMockData } from '../utils/mockData';

const DataContext = createContext(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    // During development, provide a fallback to prevent crashes during HMR
    if (import.meta.env.DEV) {
      console.warn('⚠️ useData called outside DataProvider - likely due to HMR. Providing fallback.');
      return {
        webinars: [],
        users: [],
        registrations: [],
        resources: [],
        liveSessions: {},
        chatMessages: {},
        polls: {},
        addWebinar: () => {},
        updateWebinar: () => {},
        deleteWebinar: () => {},
        getWebinarById: () => null,
        addUser: () => {},
        updateUser: () => {},
        deleteUser: () => {},
        getUserById: () => null,
        addRegistration: () => {},
        updateRegistration: () => {},
        deleteRegistration: () => {},
        cancelRegistration: () => {},
        getRegistrationsByUser: () => [],
        getRegistrationsByWebinar: () => [],
        isUserRegistered: () => false,
        addResource: () => {},
        updateResource: () => {},
        deleteResource: () => {},
        getResourcesByWebinar: () => [],
        startWebinar: () => {},
        endWebinar: () => {},
        joinSession: () => {},
        leaveSession: () => {},
        removeParticipant: () => {},
        toggleHandRaise: () => {},
        toggleChatEnabled: () => {},
        updateHostControls: () => {},
        getLiveSession: () => null,
        sendChatMessage: () => {},
        getChatMessages: () => [],
        createPoll: () => '',
        votePoll: () => {},
        closePoll: () => {},
        getWebinarPolls: () => ({})
      };
    }
    
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [webinars, setWebinars] = useState(() => {
    const saved = localStorage.getItem('eduweb-webinars');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.webinars;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('eduweb-users');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.users;
  });

  const [registrations, setRegistrations] = useState(() => {
    const saved = localStorage.getItem('eduweb-registrations');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.registrations;
  });

  const [resources, setResources] = useState(() => {
    const saved = localStorage.getItem('eduweb-resources');
    if (saved) {
      return JSON.parse(saved);
    }
    const mock = generateMockData();
    return mock.resources;
  });

  const [liveSessions, setLiveSessions] = useState(() => {
    const saved = localStorage.getItem('eduweb-live-sessions');
    if (saved) {
      return JSON.parse(saved);
    }
    return {};
  });

  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('eduweb-chat-messages');
    if (saved) {
      return JSON.parse(saved);
    }
    return {};
  });

  const [polls, setPolls] = useState(() => {
    const saved = localStorage.getItem('eduweb-polls');
    if (saved) {
      return JSON.parse(saved);
    }
    return {};
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('eduweb-webinars', JSON.stringify(webinars));
  }, [webinars]);

  useEffect(() => {
    localStorage.setItem('eduweb-users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('eduweb-registrations', JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem('eduweb-resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('eduweb-live-sessions', JSON.stringify(liveSessions));
  }, [liveSessions]);

  useEffect(() => {
    localStorage.setItem('eduweb-chat-messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('eduweb-polls', JSON.stringify(polls));
  }, [polls]);

  // ✅ REAL-TIME SYNC: Listen for localStorage changes from other tabs/components
  useEffect(() => {
    console.log('🔧 Real-time sync initialized');
    
    const handleStorageChange = (e) => {
      console.log('📡 Storage event detected:', e.key);
      
      // Only handle changes from other sources (not this tab's own changes)
      if (e.key === 'eduweb-webinars' && e.newValue) {
        try {
          const newWebinars = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Webinars updated from another source', newWebinars.length);
          setWebinars(newWebinars);
        } catch (error) {
          console.error('Error parsing webinars:', error);
        }
      }
      
      if (e.key === 'eduweb-users' && e.newValue) {
        try {
          const newUsers = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Users updated from another source');
          setUsers(newUsers);
        } catch (error) {
          console.error('Error parsing users:', error);
        }
      }
      
      if (e.key === 'eduweb-registrations' && e.newValue) {
        try {
          const newRegistrations = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Registrations updated from another source');
          setRegistrations(newRegistrations);
        } catch (error) {
          console.error('Error parsing registrations:', error);
        }
      }
      
      if (e.key === 'eduweb-resources' && e.newValue) {
        try {
          const newResources = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Resources updated from another source');
          setResources(newResources);
        } catch (error) {
          console.error('Error parsing resources:', error);
        }
      }
      
      if (e.key === 'eduweb-live-sessions' && e.newValue) {
        try {
          const newSessions = JSON.parse(e.newValue);
          console.log('📡 Real-time sync: Live sessions updated from another source');
          setLiveSessions(newSessions);
        } catch (error) {
          console.error('Error parsing live sessions:', error);
        }
      }
    };

    // Listen for storage events (cross-tab communication)
    window.addEventListener('storage', handleStorageChange);

    // Also poll localStorage periodically for same-tab updates
    const pollInterval = setInterval(() => {
      try {
        // Read from localStorage
        const savedWebinars = localStorage.getItem('eduweb-webinars');
        const savedUsers = localStorage.getItem('eduweb-users');
        const savedRegistrations = localStorage.getItem('eduweb-registrations');
        const savedResources = localStorage.getItem('eduweb-resources');
        const savedSessions = localStorage.getItem('eduweb-live-sessions');

        // Force update by creating new Date to trigger re-read
        setWebinars(prev => {
          if (!savedWebinars) return prev;
          const parsed = JSON.parse(savedWebinars);
          const prevStr = JSON.stringify(prev);
          const newStr = JSON.stringify(parsed);
          if (prevStr !== newStr) {
            console.log('🔄 Polling sync: Webinars updated', {
              count: parsed.length,
              liveCount: parsed.filter(w => w.status === 'live').length
            });
            return parsed;
          }
          return prev;
        });

        setUsers(prev => {
          if (!savedUsers) return prev;
          const parsed = JSON.parse(savedUsers);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Users updated');
            return parsed;
          }
          return prev;
        });

        setRegistrations(prev => {
          if (!savedRegistrations) return prev;
          const parsed = JSON.parse(savedRegistrations);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Registrations updated');
            return parsed;
          }
          return prev;
        });

        setResources(prev => {
          if (!savedResources) return prev;
          const parsed = JSON.parse(savedResources);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Resources updated');
            return parsed;
          }
          return prev;
        });

        setLiveSessions(prev => {
          if (!savedSessions) return prev;
          const parsed = JSON.parse(savedSessions);
          if (JSON.stringify(prev) !== JSON.stringify(parsed)) {
            console.log('🔄 Polling sync: Live sessions updated');
            return parsed;
          }
          return prev;
        });
      } catch (error) {
        console.error('Polling sync error:', error);
      }
    }, 1000); // Poll every 1 second for real-time feel

    console.log('✅ Polling started, interval ID:', pollInterval);

    return () => {
      console.log('🔧 Cleaning up sync listeners');
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(pollInterval);
    };
  }, []); // No dependencies - set up once on mount

  // Webinar CRUD
  const addWebinar = (webinar) => {
    const newWebinar = {
      ...webinar,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      createdBy: webinar.createdBy || null // Track who created the webinar
    };
    setWebinars(prev => [newWebinar, ...prev]);
    return newWebinar;
  };

  const updateWebinar = (id, updates) => {
    console.log('🔧 updateWebinar called:', { id, idType: typeof id, updates });
    setWebinars(prev => {
      const updated = prev.map(w => {
        // Handle both string and number IDs
        const match = w.id == id || w.id === id || String(w.id) === String(id);
        if (match) {
          console.log('✅ Found webinar to update:', w.id, 'with status:', updates.status);
          return { ...w, ...updates, updatedAt: new Date().toISOString() };
        }
        return w;
      });
      console.log('📊 After update, webinars:', updated.map(w => ({ id: w.id, status: w.status, title: w.title })));
      return updated;
    });
  };

  const deleteWebinar = (id) => {
    console.log('🗑️ deleteWebinar called:', { id, idType: typeof id });
    setWebinars(prev => {
      const filtered = prev.filter(w => {
        const match = w.id == id || w.id === id || String(w.id) === String(id);
        return !match;
      });
      console.log('📊 After delete, remaining webinars:', filtered.length);
      return filtered;
    });
    // Also remove related registrations
    setRegistrations(prev => prev.filter(r => {
      const match = r.webinarId == id || r.webinarId === id || String(r.webinarId) === String(id);
      return !match;
    }));
    // Also remove related resources
    setResources(prev => prev.filter(r => {
      const match = r.webinarId == id || r.webinarId === id || String(r.webinarId) === String(id);
      return !match;
    }));
  };

  // User CRUD
  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [newUser, ...prev]);
    return newUser;
  };

  const updateUser = (id, updates) => {
    setUsers(prev =>
      prev.map(u => u.id === id ? { ...u, ...updates, updatedAt: new Date().toISOString() } : u)
    );
  };

  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    // Also remove user's registrations
    setRegistrations(prev => prev.filter(r => r.userId !== id));
  };

  // Registration CRUD
  const addRegistration = (registration) => {
    const newRegistration = {
      ...registration,
      id: Date.now().toString(),
      status: 'confirmed',
      registeredAt: new Date().toISOString()
    };
    setRegistrations(prev => [newRegistration, ...prev]);
    return newRegistration;
  };

  const updateRegistration = (id, updates) => {
    setRegistrations(prev =>
      prev.map(r => r.id === id ? { ...r, ...updates } : r)
    );
  };

  const deleteRegistration = (id) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
  };

  const cancelRegistration = (userId, webinarId) => {
    setRegistrations(prev =>
      prev.filter(r => !(r.userId === userId && String(r.webinarId) === String(webinarId)))
    );
  };

  // Resource CRUD
  const addResource = (resource) => {
    const newResource = {
      ...resource,
      id: Date.now().toString(),
      uploadedAt: new Date().toISOString()
    };
    setResources(prev => [newResource, ...prev]);
    return newResource;
  };

  const updateResource = (id, updates) => {
    setResources(prev =>
      prev.map(r => r.id === id ? { ...r, ...updates } : r)
    );
  };

  const deleteResource = (id) => {
    setResources(prev => prev.filter(r => r.id !== id));
  };

  // Utility functions
  const getWebinarById = (id) => webinars.find(w => String(w.id) === String(id));
  const getUserById = (id) => users.find(u => u.id === id);
  const getRegistrationsByUser = (userId) => registrations.filter(r => r.userId === userId);
  const getRegistrationsByWebinar = (webinarId) => registrations.filter(r => String(r.webinarId) === String(webinarId));
  const getResourcesByWebinar = (webinarId) => resources.filter(r => String(r.webinarId) === String(webinarId));
  const isUserRegistered = (userId, webinarId) =>
    registrations.some(r => r.userId === userId && String(r.webinarId) === String(webinarId));

  // Live Session Management
  const startWebinar = (webinarId) => {
    updateWebinar(webinarId, { status: 'live' });
    setLiveSessions(prev => ({
      ...prev,
      [webinarId]: {
        isLive: true,
        startedAt: new Date().toISOString(),
        participants: [],
        chatEnabled: true,
        hostControls: {
          isMuted: false,
          isCameraOn: true,
          isScreenSharing: false
        }
      }
    }));
    setChatMessages(prev => ({ ...prev, [webinarId]: [] }));
  };

  const endWebinar = (webinarId) => {
    updateWebinar(webinarId, { status: 'completed' });
    setLiveSessions(prev => {
      const updated = { ...prev };
      if (updated[webinarId]) {
        updated[webinarId] = {
          ...updated[webinarId],
          isLive: false,
          endedAt: new Date().toISOString()
        };
      }
      return updated;
    });
  };

  const joinSession = (webinarId, userId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId] || {};
      const participants = session.participants || [];
      
      if (!participants.find(p => p.userId === userId)) {
        return {
          ...prev,
          [webinarId]: {
            ...session,
            participants: [
              ...participants,
              {
                userId,
                joinedAt: new Date().toISOString(),
                handRaised: false,
                isMuted: true
              }
            ]
          }
        };
      }
      return prev;
    });
  };

  const leaveSession = (webinarId, userId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          participants: session.participants.filter(p => p.userId !== userId)
        }
      };
    });
  };

  const removeParticipant = (webinarId, userId) => {
    leaveSession(webinarId, userId);
  };

  const toggleHandRaise = (webinarId, userId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          participants: session.participants.map(p =>
            p.userId === userId ? { ...p, handRaised: !p.handRaised } : p
          )
        }
      };
    });
  };

  const toggleChatEnabled = (webinarId) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          chatEnabled: !session.chatEnabled
        }
      };
    });
  };

  const updateHostControls = (webinarId, controls) => {
    setLiveSessions(prev => {
      const session = prev[webinarId];
      if (!session) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...session,
          hostControls: {
            ...session.hostControls,
            ...controls
          }
        }
      };
    });
  };

  // Chat Management
  const sendChatMessage = (webinarId, message) => {
    setChatMessages(prev => ({
      ...prev,
      [webinarId]: [
        ...(prev[webinarId] || []),
        {
          id: Date.now().toString(),
          ...message,
          timestamp: new Date().toISOString()
        }
      ]
    }));
  };

  // Poll Management
  const createPoll = (webinarId, poll) => {
    const pollId = Date.now().toString();
    setPolls(prev => ({
      ...prev,
      [webinarId]: {
        ...(prev[webinarId] || {}),
        [pollId]: {
          id: pollId,
          ...poll,
          votes: {},
          createdAt: new Date().toISOString(),
          isActive: true
        }
      }
    }));
    return pollId;
  };

  const votePoll = (webinarId, pollId, userId, optionIndex) => {
    setPolls(prev => {
      const webinarPolls = prev[webinarId] || {};
      const poll = webinarPolls[pollId];
      if (!poll) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...webinarPolls,
          [pollId]: {
            ...poll,
            votes: {
              ...poll.votes,
              [userId]: optionIndex
            }
          }
        }
      };
    });
  };

  const closePoll = (webinarId, pollId) => {
    setPolls(prev => {
      const webinarPolls = prev[webinarId] || {};
      const poll = webinarPolls[pollId];
      if (!poll) return prev;
      
      return {
        ...prev,
        [webinarId]: {
          ...webinarPolls,
          [pollId]: {
            ...poll,
            isActive: false
          }
        }
      };
    });
  };

  const getLiveSession = (webinarId) => liveSessions[webinarId] || null;
  const getChatMessages = (webinarId) => chatMessages[webinarId] || [];
  const getWebinarPolls = (webinarId) => polls[webinarId] || {};

  return (
    <DataContext.Provider
      value={{
        // Data
        webinars,
        users,
        registrations,
        resources,
        liveSessions,
        chatMessages,
        polls,
        // Webinar CRUD
        addWebinar,
        updateWebinar,
        deleteWebinar,
        getWebinarById,
        // User CRUD
        addUser,
        updateUser,
        deleteUser,
        getUserById,
        // Registration CRUD
        addRegistration,
        updateRegistration,
        deleteRegistration,
        cancelRegistration,
        getRegistrationsByUser,
        getRegistrationsByWebinar,
        isUserRegistered,
        // Resource CRUD
        addResource,
        updateResource,
        deleteResource,
        getResourcesByWebinar,
        // Live Session Management
        startWebinar,
        endWebinar,
        joinSession,
        leaveSession,
        removeParticipant,
        toggleHandRaise,
        toggleChatEnabled,
        updateHostControls,
        getLiveSession,
        // Chat Management
        sendChatMessage,
        getChatMessages,
        // Poll Management
        createPoll,
        votePoll,
        closePoll,
        getWebinarPolls
      }}
    >
      {children}
    </DataContext.Provider>
  );
};