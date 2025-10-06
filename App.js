import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, Dimensions, TextInput, Alert, Modal, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Path } from 'react-native-svg';

const COLORS = {
  darkTeal: '#1A4D4A',
  lightMint: '#E9F7F5',
  buttonTeal: '#B3DDD7',
  textDark: '#333333',
  link: '#333333',
  white: '#FFFFFF',
  success: '#27AE60',
  error: '#E74C3C',
};

const { height, width } = Dimensions.get('window');

// Funções responsivas mais simples e eficazes
const rh = (h) => (height * h) / 100; // Responsive Height
const rw = (w) => (width * w) / 100; // Responsive Width
const rf = (f) => Math.max(12, (width * f) / 400); // Responsive Font

// Simulação de banco de dados de usuários
const usersDatabase = [
  { email: 'aluno@escola.com', password: '123456', name: 'Aluno Teste' }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showResetSuccessModal, setShowResetSuccessModal] = useState(false);

  // TELA DE BOAS-VINDAS
  const WelcomeScreen = () => (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topSection}>
          <View style={styles.waveBackground}>
            <Svg
              height="100%"
              width={width}
              viewBox={`0 0 ${width} ${rh(50)}`}
              preserveAspectRatio="none"
            >
              <Path
                fill={COLORS.buttonTeal}
                d={`M0,0 L0,${rh(40)} Q${width * 0.25} ${rh(45)}, ${width * 0.5} ${rh(40)} Q${width * 0.75} ${rh(35)}, ${width} ${rh(40)} L${width},0 Z`}
              />
            </Svg>
          </View>

          <View style={styles.darkWave}>
            <Svg
              height="100%"
              width={width}
              viewBox={`0 0 ${width} ${rh(50)}`}
              preserveAspectRatio="none"
            >
              <Path
                fill={COLORS.darkTeal}
                d={`M0,0 L0,${rh(38)} Q${width * 0.25} ${rh(43)}, ${width * 0.5} ${rh(38)} Q${width * 0.75} ${rh(33)}, ${width} ${rh(38)} L${width},0 Z`}
              />
            </Svg>
          </View>

          <View style={styles.logoContainer}>
            <Image 
              source={require('./assets/logo.png')} 
              style={styles.welcomeLogo} 
              resizeMode="contain" 
            />
          </View>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.contentWrapper}>
            <Text style={styles.greeting}>
              Olá, <Text style={styles.studentName}>Aluno!</Text>
            </Text>
            
            <Text style={styles.tagline}>
              Seu cardápio e sua refeição em um só lugar.
            </Text>

            <TouchableOpacity 
              style={styles.button} 
              onPress={() => setCurrentScreen('register')} 
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>COMEÇAR AGORA</Text>
              <Ionicons name="chevron-forward" size={rf(20)} color={COLORS.textDark} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setCurrentScreen('login')} style={styles.loginLinkContainer}>
              <Text style={styles.loginLink}>Já tenho uma conta.</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );

  // HEADER COMUM PARA LOGIN E CADASTRO
  const ScreenHeader = ({ onBack }) => (
    <View style={styles.headerTopSection}>
      <View style={styles.waveBackground}>
        <Svg
          height="100%"
          width={width}
          viewBox={`0 0 ${width} ${rh(50)}`}
          preserveAspectRatio="none"
        >
          <Path
            fill={COLORS.buttonTeal}
            d={`M0,0 L0,${rh(40)} Q${width * 0.25} ${rh(45)}, ${width * 0.5} ${rh(40)} Q${width * 0.75} ${rh(35)}, ${width} ${rh(40)} L${width},0 Z`}
          />
        </Svg>
      </View>

      <View style={styles.darkWave}>
        <Svg
          height="100%"
          width={width}
          viewBox={`0 0 ${width} ${rh(50)}`}
          preserveAspectRatio="none"
        >
          <Path
            fill={COLORS.darkTeal}
            d={`M0,0 L0,${rh(38)} Q${width * 0.25} ${rh(43)}, ${width * 0.5} ${rh(38)} Q${width * 0.75} ${rh(33)}, ${width} ${rh(38)} L${width},0 Z`}
          />
        </Svg>
      </View>

      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Ionicons name="chevron-back" size={rf(24)} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.headerLogoContainer}>
        <Image 
          source={require('./assets/logo.png')} 
          style={styles.headerLogo} 
          resizeMode="contain" 
        />
      </View>
    </View>
  );

  // TELA DE LOGIN
  const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const toggleShowPassword = () => {
      setShowPassword(!showPassword);
    };

    const handleLogin = () => {
      const user = usersDatabase.find(u => u.email === email && u.password === password);
      if (user) {
        Alert.alert('Sucesso', 'Login realizado com sucesso!');
        // Aqui você pode navegar para a tela principal do app
      } else {
        Alert.alert('Erro', 'Email ou senha incorretos!');
      }
    };

    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ScreenHeader onBack={() => setCurrentScreen('welcome')} />

          <View style={styles.loginFormContainer}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Senha"
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity 
                style={styles.eyeIcon}
                onPress={toggleShowPassword}
              >
                <Ionicons 
                  name={showPassword ? "eye-off" : "eye"} 
                  size={rf(20)} 
                  color="#999" 
                />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity 
              style={styles.loginButton} 
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>ENTRAR</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.forgotPassword}
              onPress={() => setCurrentScreen('resetPassword')}
            >
              <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  };

  // TELA DE REDEFINIR SENHA
  const ResetPasswordScreen = () => {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState({
      email: '',
      newPassword: '',
      confirmPassword: ''
    });

    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    const validateField = (field, value) => {
      const newErrors = { ...errors };

      switch (field) {
        case 'email':
          if (!value) {
            newErrors.email = 'Email é obrigatório';
          } else if (!validateEmail(value)) {
            newErrors.email = 'Email inválido';
          } else if (!usersDatabase.find(u => u.email === value)) {
            newErrors.email = 'Email não cadastrado';
          } else {
            newErrors.email = '';
          }
          break;
        case 'newPassword':
          if (!value) {
            newErrors.newPassword = 'Nova senha é obrigatória';
          } else if (value.length < 6) {
            newErrors.newPassword = 'A senha deve ter pelo menos 6 caracteres';
          } else {
            newErrors.newPassword = '';
          }
          break;
        case 'confirmPassword':
          if (!value) {
            newErrors.confirmPassword = 'Confirme sua senha';
          } else if (value !== newPassword) {
            newErrors.confirmPassword = 'As senhas não coincidem';
          } else {
            newErrors.confirmPassword = '';
          }
          break;
      }

      setErrors(newErrors);
    };

    const toggleShowNewPassword = () => {
      setShowNewPassword(!showNewPassword);
    };

    const toggleShowConfirmPassword = () => {
      setShowConfirmPassword(!showConfirmPassword);
    };

    const handleResetPassword = () => {
      // Validar todos os campos
      validateField('email', email);
      validateField('newPassword', newPassword);
      validateField('confirmPassword', confirmPassword);

      // Verificar se há erros
      const hasErrors = Object.values(errors).some(error => error !== '') || 
                       !email || !newPassword || !confirmPassword;

      if (hasErrors) {
        Alert.alert('Erro', 'Por favor, corrija os erros antes de continuar!');
        return;
      }

      // Simular redefinição de senha bem-sucedida
      const userIndex = usersDatabase.findIndex(u => u.email === email);
      if (userIndex !== -1) {
        usersDatabase[userIndex].password = newPassword;
        setShowResetSuccessModal(true);
      }
    };

    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ScreenHeader onBack={() => setCurrentScreen('login')} />

          <ScrollView 
            style={styles.resetScrollContainer}
            contentContainerStyle={styles.resetFormContainer}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.resetTitleContainer}>
              <Text style={styles.resetTitle}>Redefinir Senha</Text>
              <Text style={styles.resetSubtitle}>
                Digite seu email e crie uma nova senha para sua conta.
              </Text>
            </View>

            {/* EMAIL */}
            <View>
              <TextInput
                style={[
                  styles.input,
                  errors.email && styles.inputError
                ]}
                placeholder="Email cadastrado"
                placeholderTextColor="#999"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  validateField('email', text);
                }}
                onBlur={() => validateField('email', email)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
            </View>

            {/* NOVA SENHA */}
            <View>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={[
                    styles.passwordInput,
                    errors.newPassword && styles.inputError
                  ]}
                  placeholder="Nova senha"
                  placeholderTextColor="#999"
                  secureTextEntry={!showNewPassword}
                  value={newPassword}
                  onChangeText={(text) => {
                    setNewPassword(text);
                    validateField('newPassword', text);
                    if (confirmPassword) {
                      validateField('confirmPassword', confirmPassword);
                    }
                  }}
                  onBlur={() => validateField('newPassword', newPassword)}
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={toggleShowNewPassword}
                >
                  <Ionicons 
                    name={showNewPassword ? "eye-off" : "eye"} 
                    size={rf(20)} 
                    color="#999" 
                  />
                </TouchableOpacity>
              </View>
              {errors.newPassword ? <Text style={styles.errorText}>{errors.newPassword}</Text> : null}
            </View>

            {/* CONFIRMAR NOVA SENHA */}
            <View>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={[
                    styles.passwordInput,
                    errors.confirmPassword && styles.inputError
                  ]}
                  placeholder="Confirmar nova senha"
                  placeholderTextColor="#999"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    validateField('confirmPassword', text);
                  }}
                  onBlur={() => validateField('confirmPassword', confirmPassword)}
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={toggleShowConfirmPassword}
                >
                  <Ionicons 
                    name={showConfirmPassword ? "eye-off" : "eye"} 
                    size={rf(20)} 
                    color="#999" 
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}
            </View>
            
            <TouchableOpacity 
              style={styles.resetButton} 
              onPress={handleResetPassword}
            >
              <Text style={styles.resetButtonText}>REDEFINIR SENHA</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.backToLogin}
              onPress={() => setCurrentScreen('login')}
            >
              <Text style={styles.backToLoginText}>Voltar para o login</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* MODAL DE SUCESSO DA REDEFINIÇÃO */}
          <Modal
            visible={showResetSuccessModal}
            transparent={true}
            animationType="fade"
          >
            <View style={styles.modalOverlay}>
              <View style={styles.successModal}>
                <View style={styles.successIcon}>
                  <Ionicons name="checkmark-circle" size={rf(60)} color={COLORS.success} />
                </View>
                <Text style={styles.successTitle}>Senha Redefinida!</Text>
                <Text style={styles.successMessage}>
                  Sua senha foi redefinida com sucesso. Agora você pode fazer login com sua nova senha.
                </Text>
                <TouchableOpacity 
                  style={styles.successButton}
                  onPress={() => {
                    setShowResetSuccessModal(false);
                    setCurrentScreen('login');
                  }}
                >
                  <Text style={styles.successButtonText}>FAZER LOGIN</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      </SafeAreaView>
    );
  };

  // TELA DE CADASTRO
  const RegisterScreen = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    // Estados para mensagens de erro
    const [errors, setErrors] = useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    });

    // Função para validar email
    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    // Função para validar campos em tempo real
    const validateField = (field, value) => {
      const newErrors = { ...errors };

      switch (field) {
        case 'name':
          newErrors.name = value ? '' : 'Nome é obrigatório';
          break;
        case 'email':
          if (!value) {
            newErrors.email = 'Email é obrigatório';
          } else if (!validateEmail(value)) {
            newErrors.email = 'Email inválido';
          } else if (usersDatabase.find(u => u.email === value)) {
            newErrors.email = 'Este email já está cadastrado';
          } else {
            newErrors.email = '';
          }
          break;
        case 'password':
          if (!value) {
            newErrors.password = 'Senha é obrigatória';
          } else if (value.length < 6) {
            newErrors.password = 'A senha deve ter pelo menos 6 caracteres';
          } else {
            newErrors.password = '';
          }
          break;
        case 'confirmPassword':
          if (!value) {
            newErrors.confirmPassword = 'Confirme sua senha';
          } else if (value !== password) {
            newErrors.confirmPassword = 'As senhas não coincidem';
          } else {
            newErrors.confirmPassword = '';
          }
          break;
      }

      setErrors(newErrors);
    };

    const toggleShowPassword = () => {
      setShowPassword(!showPassword);
    };

    const toggleShowConfirmPassword = () => {
      setShowConfirmPassword(!showConfirmPassword);
    };

    const handleRegister = () => {
      // Validar todos os campos
      validateField('name', name);
      validateField('email', email);
      validateField('password', password);
      validateField('confirmPassword', confirmPassword);

      // Verificar se há erros
      const hasErrors = Object.values(errors).some(error => error !== '') || 
                       !name || !email || !password || !confirmPassword;

      if (hasErrors) {
        Alert.alert('Erro', 'Por favor, corrija os erros antes de continuar!');
        return;
      }

      // Simular cadastro bem-sucedido
      usersDatabase.push({ name, email, password });
      setShowSuccessModal(true);
    };

    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <ScreenHeader onBack={() => setCurrentScreen('welcome')} />

          <ScrollView 
            style={styles.registerScrollContainer}
            contentContainerStyle={styles.registerFormContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* TÍTULO BEM MAIS PARA CIMA - SEM PADDING NO CONTAINER */}
            <View style={styles.registerTitleContainer}>
              <Text style={styles.registerTitle}>Crie sua conta no</Text>
              <Text style={styles.registerSubtitle}>Menu Inteligente</Text>
            </View>

            {/* NOME COMPLETO */}
            <View>
              <TextInput
                style={[
                  styles.input,
                  errors.name && styles.inputError
                ]}
                placeholder="Nome completo"
                placeholderTextColor="#999"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  validateField('name', text);
                }}
                onBlur={() => validateField('name', name)}
              />
              {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
            </View>

            {/* EMAIL */}
            <View>
              <TextInput
                style={[
                  styles.input,
                  errors.email && styles.inputError
                ]}
                placeholder="Email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  validateField('email', text);
                }}
                onBlur={() => validateField('email', email)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
            </View>

            {/* SENHA */}
            <View>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={[
                    styles.passwordInput,
                    errors.password && styles.inputError
                  ]}
                  placeholder="Senha"
                  placeholderTextColor="#999"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    validateField('password', text);
                    // Validar confirmação de senha também
                    if (confirmPassword) {
                      validateField('confirmPassword', confirmPassword);
                    }
                  }}
                  onBlur={() => validateField('password', password)}
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={toggleShowPassword}
                >
                  <Ionicons 
                    name={showPassword ? "eye-off" : "eye"} 
                    size={rf(20)} 
                    color="#999" 
                  />
                </TouchableOpacity>
              </View>
              {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}
            </View>

            {/* CONFIRMAR SENHA */}
            <View>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={[
                    styles.passwordInput,
                    errors.confirmPassword && styles.inputError
                  ]}
                  placeholder="Confirmar senha"
                  placeholderTextColor="#999"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    validateField('confirmPassword', text);
                  }}
                  onBlur={() => validateField('confirmPassword', confirmPassword)}
                />
                <TouchableOpacity 
                  style={styles.eyeIcon}
                  onPress={toggleShowConfirmPassword}
                >
                  <Ionicons 
                    name={showConfirmPassword ? "eye-off" : "eye"} 
                    size={rf(20)} 
                    color="#999" 
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword ? <Text style={styles.errorText}>{errors.confirmPassword}</Text> : null}
            </View>
            
            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
              <Text style={styles.registerButtonText}>CADASTRAR</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* MODAL DE SUCESSO */}
          <Modal
            visible={showSuccessModal}
            transparent={true}
            animationType="fade"
          >
            <View style={styles.modalOverlay}>
              <View style={styles.successModal}>
                <View style={styles.successIcon}>
                  <Ionicons name="checkmark-circle" size={rf(60)} color={COLORS.success} />
                </View>
                <Text style={styles.successTitle}>Cadastro Realizado!</Text>
                <Text style={styles.successMessage}>Sua conta foi criada com sucesso.</Text>
                <TouchableOpacity 
                  style={styles.successButton}
                  onPress={() => {
                    setShowSuccessModal(false);
                    setCurrentScreen('login');
                  }}
                >
                  <Text style={styles.successButtonText}>FAZER LOGIN</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      </SafeAreaView>
    );
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen />;
      case 'register':
        return <RegisterScreen />;
      case 'resetPassword':
        return <ResetPasswordScreen />;
      default:
        return <WelcomeScreen />;
    }
  };

  return renderScreen();
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.darkTeal,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.lightMint,
  },
  topSection: {
    height: rh(50),
    position: 'relative',
  },
  waveBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  darkWave: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  logoContainer: {
    position: 'absolute',
    top: rh(5),
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  welcomeLogo: {
    width: rw(80),
    height: rh(25),
    maxWidth: 350,
    maxHeight: 220,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: COLORS.lightMint,
  },
  contentWrapper: {
    position: 'absolute',
    top: rh(2),
    left: 0,
    right: 0,
    paddingHorizontal: rw(5),
    alignItems: 'center',
  },
  greeting: {
    fontSize: rf(28),
    color: COLORS.textDark,
    marginBottom: rh(1),
    textAlign: 'center',
    fontFamily: 'serif',
    fontWeight: 'bold',
  },
  studentName: {
    fontWeight: 'bold',
    fontFamily: 'serif',
  },
  tagline: {
    fontSize: rf(16),
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: rh(6),
    fontFamily: 'serif',
    lineHeight: rf(22),
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.buttonTeal,
    paddingVertical: rh(1.5),
    paddingHorizontal: rw(8),
    borderRadius: 8,
    width: rw(80),
    marginBottom: rh(2),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: rh(6),
  },
  buttonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginRight: rw(2),
    fontFamily: 'serif',
  },
  loginLinkContainer: {
    paddingVertical: rh(1),
  },
  loginLink: {
    fontSize: rf(14),
    color: COLORS.link,
    textDecorationLine: 'underline',
    fontFamily: 'serif',
  },
  headerTopSection: {
    height: rh(50),
    position: 'relative',
  },
  headerContainer: {
    position: 'absolute',
    top: rh(4),
    left: rw(3),
    zIndex: 10,
  },
  backButton: {
    padding: rw(2),
  },
  headerLogoContainer: {
    position: 'absolute',
    top: rh(5),
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  headerLogo: {
    width: rw(80),
    height: rh(25),
    maxWidth: 350,
    maxHeight: 220,
  },
  loginFormContainer: {
    flex: 1,
    paddingHorizontal: rw(5),
    paddingTop: rh(3),
  },
  registerScrollContainer: {
    flex: 1,
  },
  registerFormContainer: {
    paddingHorizontal: rw(5),
    paddingTop: 0,
    paddingBottom: rh(3),
  },
  resetScrollContainer: {
    flex: 1,
  },
  resetFormContainer: {
    paddingHorizontal: rw(5),
    paddingTop: 0,
    paddingBottom: rh(3),
  },
  // TÍTULO BEM NO TOPO - SEM ESPAÇAMENTO
  registerTitleContainer: {
    alignItems: 'center',
    marginBottom: rh(2),
    marginTop: rh(1),
  },
  resetTitleContainer: {
    alignItems: 'center',
    marginBottom: rh(2),
    marginTop: rh(1),
  },
  registerTitle: {
    fontSize: rf(22),
    color: COLORS.textDark,
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: rh(0.5),
  },
  registerSubtitle: {
    fontSize: rf(26),
    color: COLORS.textDark,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resetTitle: {
    fontSize: rf(26),
    color: COLORS.textDark,
    fontFamily: 'serif',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: rh(1),
  },
  resetSubtitle: {
    fontSize: rf(16),
    color: COLORS.textDark,
    fontFamily: 'serif',
    textAlign: 'center',
    lineHeight: rf(22),
    paddingHorizontal: rw(5),
  },
  input: {
    backgroundColor: COLORS.white,
    paddingHorizontal: rw(4),
    paddingVertical: rh(1.5),
    borderRadius: 8,
    marginBottom: rh(0.5),
    fontSize: rf(16),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: rh(5),
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  // Container para campos de senha com ícone
  passwordContainer: {
    position: 'relative',
    marginBottom: rh(0.5),
  },
  passwordInput: {
    backgroundColor: COLORS.white,
    paddingHorizontal: rw(4),
    paddingVertical: rh(1.5),
    borderRadius: 8,
    fontSize: rf(16),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: rh(5),
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingRight: rw(12), // Espaço para o ícone
  },
  eyeIcon: {
    position: 'absolute',
    right: rw(3),
    top: rh(1.8),
    padding: rw(1),
  },
  inputError: {
    borderColor: COLORS.error,
    borderWidth: 1,
  },
  errorText: {
    color: COLORS.error,
    fontSize: rf(12),
    marginBottom: rh(1),
    marginLeft: rw(1),
    fontFamily: 'serif',
  },
  loginButton: {
    backgroundColor: COLORS.buttonTeal,
    paddingVertical: rh(1.5),
    borderRadius: 8,
    alignItems: 'center',
    marginTop: rh(2),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: rh(6),
  },
  loginButtonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: COLORS.textDark,
    fontFamily: 'serif',
  },
  registerButton: {
    backgroundColor: COLORS.buttonTeal,
    paddingVertical: rh(1.5),
    borderRadius: 8,
    alignItems: 'center',
    marginTop: rh(2),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: rh(6),
  },
  registerButtonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: COLORS.textDark,
    fontFamily: 'serif',
  },
  resetButton: {
    backgroundColor: COLORS.buttonTeal,
    paddingVertical: rh(1.5),
    borderRadius: 8,
    alignItems: 'center',
    marginTop: rh(2),
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: rh(6),
  },
  resetButtonText: {
    fontSize: rf(16),
    fontWeight: 'bold',
    color: COLORS.textDark,
    fontFamily: 'serif',
  },
  forgotPassword: {
    alignItems: 'center',
    marginTop: rh(2),
  },
  forgotPasswordText: {
    fontSize: rf(14),
    color: COLORS.link,
    textDecorationLine: 'underline',
    fontFamily: 'serif',
  },
  backToLogin: {
    alignItems: 'center',
    marginTop: rh(2),
  },
  backToLoginText: {
    fontSize: rf(14),
    color: COLORS.link,
    textDecorationLine: 'underline',
    fontFamily: 'serif',
  },
  // Estilos do Modal de Sucesso
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: rw(5),
  },
  successModal: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: rw(6),
    alignItems: 'center',
    width: rw(85),
    maxWidth: 350,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  successIcon: {
    marginBottom: rh(2),
  },
  successTitle: {
    fontSize: rf(22),
    fontWeight: 'bold',
    color: COLORS.success,
    marginBottom: rh(1),
    fontFamily: 'serif',
    textAlign: 'center',
  },
  successMessage: {
    fontSize: rf(15),
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: rh(3),
    fontFamily: 'serif',
    lineHeight: rf(20),
  },
  successButton: {
    backgroundColor: COLORS.buttonTeal,
    paddingVertical: rh(1.5),
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    minHeight: rh(5),
  },
  successButtonText: {
    fontSize: rf(15),
    fontWeight: 'bold',
    color: COLORS.textDark,
    fontFamily: 'serif',
  },
});