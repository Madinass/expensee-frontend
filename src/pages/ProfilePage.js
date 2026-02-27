// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { usersAPI } from '../api/users';
// import toast from 'react-hot-toast';
// import '../styles/profile.css';

// const ProfilePage = () => {
//   const { user, updateUser } = useAuth();
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phoneNumber: '',
//     currency: 'KZT'
//   });
//   const [passwordData, setPasswordData] = useState({
//     oldPassword: '',
//     newPassword: '',
//     confirmPassword: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState('profile');

//   useEffect(() => {
//     if (user) {
//       setFormData({
//         fullName: user.fullName || '',
//         email: user.email || '',
//         phoneNumber: user.phoneNumber || '',
//         currency: user.currency || 'KZT'
//       });
//     }
//   }, [user]);

//   const handleProfileUpdate = async (e) => {
//     e.preventDefault();
    
//     try {
//       setLoading(true);
//       const response = await usersAPI.updateProfile(formData);
//       if (response.data) {
//         updateUser(response.data);
//         toast.success('Профиль сәтті жаңартылды');
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Жаңарту қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handlePasswordChange = async (e) => {
//     e.preventDefault();
    
//     const { oldPassword, newPassword, confirmPassword } = passwordData;
    
//     if (!oldPassword || !newPassword || !confirmPassword) {
//       toast.error('Барлық өрістерді толтырыңыз');
//       return;
//     }
    
//     if (newPassword !== confirmPassword) {
//       toast.error('Жаңа құпиясөздер сәйкес келмейді');
//       return;
//     }
    
//     if (newPassword.length < 6) {
//       toast.error('Құпиясөз кемінде 6 таңба болуы керек');
//       return;
//     }

//     try {
//       setLoading(true);
//       await usersAPI.changePassword(oldPassword, newPassword);
//       setPasswordData({
//         oldPassword: '',
//         newPassword: '',
//         confirmPassword: ''
//       });
//       toast.success('Құпиясөз сәтті өзгертілді');
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Құпиясөзді өзгерту қатесі');
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!user) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="profile-container">
//       <div className="profile-header">
//         <h1>Профиль</h1>
//         <p>Жеке ақпаратыңызды басқарыңыз</p>
//       </div>

//       <div className="profile-tabs">
//         <button
//           className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
//           onClick={() => setActiveTab('profile')}
//         >
//           Профиль ақпараты
//         </button>
//         <button
//           className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
//           onClick={() => setActiveTab('password')}
//         >
//           Құпиясөзді өзгерту
//         </button>
//       </div>

//       <div className="profile-content">
//         {activeTab === 'profile' ? (
//           <form onSubmit={handleProfileUpdate} className="profile-form">
//             <div className="form-group">
//               <label>Аты-жөні</label>
//               <input
//                 type="text"
//                 value={formData.fullName}
//                 onChange={(e) => setFormData({...formData, fullName: e.target.value})}
//                 required
//               />
//             </div>

//             <div className="form-group">
//               <label>Email</label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 disabled
//                 className="disabled-input"
//               />
//               <small className="hint">Email өзгерту мүмкін емес</small>
//             </div>

//             <div className="form-group">
//               <label>Телефон нөмірі</label>
//               <input
//                 type="tel"
//                 value={formData.phoneNumber}
//                 onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
//                 placeholder="+7 XXX XXX XXXX"
//               />
//             </div>

//             <div className="form-group">
//               <label>Валюта</label>
//               <select
//                 value={formData.currency}
//                 onChange={(e) => setFormData({...formData, currency: e.target.value})}
//               >
//                 <option value="KZT">🇰🇿 KZT (Теңге)</option>
//                 <option value="USD">🇺🇸 USD (Доллар)</option>
//                 <option value="EUR">🇪🇺 EUR (Еуро)</option>
//                 <option value="RUB">🇷🇺 RUB (Рубль)</option>
//               </select>
//             </div>

//             <button type="submit" className="btn-primary" disabled={loading}>
//               {loading ? 'Сақталуда...' : 'Сақтау'}
//             </button>
//           </form>
//         ) : (
//           <form onSubmit={handlePasswordChange} className="profile-form">
//             <div className="form-group">
//               <label>Ескі құпиясөз</label>
//               <input
//                 type="password"
//                 value={passwordData.oldPassword}
//                 onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})}
//                 required
//               />
//             </div>

//             <div className="form-group">
//               <label>Жаңа құпиясөз</label>
//               <input
//                 type="password"
//                 value={passwordData.newPassword}
//                 onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
//                 required
//               />
//             </div>

//             <div className="form-group">
//               <label>Жаңа құпиясөзді қайталаңыз</label>
//               <input
//                 type="password"
//                 value={passwordData.confirmPassword}
//                 onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
//                 required
//               />
//             </div>

//             <button type="submit" className="btn-primary" disabled={loading}>
//               {loading ? 'Өзгертілуде...' : 'Құпиясөзді өзгерту'}
//             </button>
//           </form>
//         )}

//         <div className="profile-info-card">
//           <h3>Аккаунт ақпараты</h3>
//           <div className="info-item">
//             <span className="label">Тіркелген күні:</span>
//             <span className="value">
//               {user.createdAt ? new Date(user.createdAt).toLocaleDateString('kk-KZ') : 'Белгісіз'}
//             </span>
//           </div>
//           <div className="info-item">
//             <span className="label">Соңғы кіру:</span>
//             <span className="value">
//               {user.lastLogin ? new Date(user.lastLogin).toLocaleString('kk-KZ') : 'Белгісіз'}
//             </span>
//           </div>
//           <div className="info-item">
//             <span className="label">Рөл:</span>
//             <span className="value role-badge">
//               {user.role === 'ADMIN' ? 'Администратор' : 'Пайдаланушы'}
//             </span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfilePage;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usersAPI } from '../api/users';
import toast from 'react-hot-toast';
import '../styles/profile.css';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    currency: 'KZT'
  });
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        currency: user.currency || 'KZT'
      });
    }
  }, [user]);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const response = await usersAPI.updateProfile(formData);
      if (response.data) {
        updateUser(response.data);
        toast.success('Профиль сәтті жаңартылды');
        
        // Принудительно перезагружаем страницу для применения валюты
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Жаңарту қатесі');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    const { oldPassword, newPassword, confirmPassword } = passwordData;
    
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error('Барлық өрістерді толтырыңыз');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      toast.error('Жаңа құпиясөздер сәйкес келмейді');
      return;
    }
    
    if (newPassword.length < 6) {
      toast.error('Құпиясөз кемінде 6 таңба болуы керек');
      return;
    }

    try {
      setLoading(true);
      await usersAPI.changePassword(oldPassword, newPassword);
      setPasswordData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      toast.success('Құпиясөз сәтті өзгертілді');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Құпиясөзді өзгерту қатесі');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Профиль</h1>
        <p>Жеке ақпаратыңызды басқарыңыз</p>
      </div>

      <div className="profile-tabs">
        <button
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Профиль ақпараты
        </button>
        <button
          className={`tab-btn ${activeTab === 'password' ? 'active' : ''}`}
          onClick={() => setActiveTab('password')}
        >
          Құпиясөзді өзгерту
        </button>
      </div>

      <div className="profile-content">
        {activeTab === 'profile' ? (
          <form onSubmit={handleProfileUpdate} className="profile-form">
            <div className="form-group">
              <label>Аты-жөні</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="disabled-input"
              />
              <small className="hint">Email өзгерту мүмкін емес</small>
            </div>

            <div className="form-group">
              <label>Телефон нөмірі</label>
              <input
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                placeholder="+7 XXX XXX XXXX"
              />
            </div>

            <div className="form-group">
              <label>Валюта</label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData({...formData, currency: e.target.value})}
              >
                <option value="KZT">🇰🇿 KZT (Қазақстан теңгесі) - ₸</option>
                <option value="USD">🇺🇸 USD (АҚШ доллары) - $</option>
              </select>
              <small className="hint">
                Валютаны өзгерткен соң, барлық сомалар автоматты түрде ауысады
              </small>
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Сақталуда...' : 'Сақтау'}
            </button>
          </form>
        ) : (
          <form onSubmit={handlePasswordChange} className="profile-form">
            <div className="form-group">
              <label>Ескі құпиясөз</label>
              <input
                type="password"
                value={passwordData.oldPassword}
                onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Жаңа құпиясөз</label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label>Жаңа құпиясөзді қайталаңыз</label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Өзгертілуде...' : 'Құпиясөзді өзгерту'}
            </button>
          </form>
        )}

        <div className="profile-info-card">
          <h3>Аккаунт ақпараты</h3>
          <div className="info-item">
            <span className="label">Тіркелген күні:</span>
            <span className="value">
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString('kk-KZ') : 'Белгісіз'}
            </span>
          </div>
          <div className="info-item">
            <span className="label">Соңғы кіру:</span>
            <span className="value">
              {user.lastLogin ? new Date(user.lastLogin).toLocaleString('kk-KZ') : 'Белгісіз'}
            </span>
          </div>
          <div className="info-item">
            <span className="label">Рөл:</span>
            <span className="value role-badge">
              {user.role === 'ADMIN' ? 'Администратор' : 'Пайдаланушы'}
            </span>
          </div>
          <div className="info-item">
            <span className="label">Қолданыстағы валюта:</span>
            <span className="value currency-badge">
              {user.currency === 'USD' ? '$ USD' : '₸ KZT'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;