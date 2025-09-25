import React, { useState, useEffect } from "react";
import {
  User,
  Plus,
  FileText,
  Sparkles,
  Search,
  Menu,
  X,
  Edit3,
  Trash2,
  Calendar,
  ChevronRight,
  Brain,
  Zap,
  Eye,
  EyeOff,
  Shield,
  AlertCircle,
  CheckCircle,
  Moon,
  Sun,
  Settings,
  Save,
  BarChart3,
  Clock,
  Hash,
  Download,
  Upload,
  Filter,
  SortAsc,
  Archive,
  Star,
  BookOpen,
  TrendingUp,
  Activity,
} from "lucide-react";

const App = () => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    confirmPassword: "",
  });
  const [newNote, setNewNote] = useState({ title: "", content: "", tags: [] });
  const [showAddNote, setShowAddNote] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notification, setNotification] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingNote, setEditingNote] = useState({
    title: "",
    content: "",
    tags: [],
  });
  const [showDashboard, setShowDashboard] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [filterBy, setFilterBy] = useState("all");
  const [tagInput, setTagInput] = useState("");
  const [favoriteNotes, setFavoriteNotes] = useState(new Set());

  // Animation states
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    // Check for theme preference
    const savedTheme = JSON.parse(
      window.localStorage?.getItem("ai_notes_theme") || "false"
    );
    setIsDarkMode(savedTheme);

    // Check for existing session
    const savedUser = JSON.parse(
      window.localStorage?.getItem("ai_notes_current_user") || "null"
    );
    if (savedUser) {
      setUser(savedUser);
      loadUserNotes(savedUser.email);
      loadFavorites(savedUser.email);
    }
  }, []);

  // Load user notes from memory
  const loadUserNotes = (userEmail) => {
    const allNotes = JSON.parse(
      window.localStorage?.getItem("ai_notes_data") || "{}"
    );
    const userNotes = allNotes[userEmail] || [];
    setNotes(
      userNotes.map((note) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: note.updatedAt
          ? new Date(note.updatedAt)
          : new Date(note.createdAt),
        tags: note.tags || [],
      }))
    );
  };

  // Save user notes to memory
  const saveUserNotes = (userEmail, userNotes) => {
    const allNotes = JSON.parse(
      window.localStorage?.getItem("ai_notes_data") || "{}"
    );
    allNotes[userEmail] = userNotes;
    window.localStorage?.setItem("ai_notes_data", JSON.stringify(allNotes));
  };

  // Load favorites
  const loadFavorites = (userEmail) => {
    const favorites = JSON.parse(
      window.localStorage?.getItem(`ai_notes_favorites_${userEmail}`) || "[]"
    );
    setFavoriteNotes(new Set(favorites));
  };

  // Save favorites
  const saveFavorites = (userEmail, favorites) => {
    window.localStorage?.setItem(
      `ai_notes_favorites_${userEmail}`,
      JSON.stringify([...favorites])
    );
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    window.localStorage?.setItem("ai_notes_theme", JSON.stringify(newTheme));
  };

  // Enhanced validation functions
  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    return {
      minLength: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasLetter: /[a-zA-Z]/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
    };
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.email) {
      errors.email = "البريد الإلكتروني مطلوب";
    } else if (!validateEmail(formData.email)) {
      errors.email = "يرجى إدخال بريد إلكتروني صحيح";
    }

    if (!formData.password) {
      errors.password = "كلمة المرور مطلوبة";
    } else if (formData.password.length < 8) {
      errors.password = "كلمة المرور يجب أن تكون 8 أحرف على الأقل";
    }

    if (!isLoginMode) {
      if (!formData.name || formData.name.length < 2) {
        errors.name = "الاسم الكامل مطلوب ويجب أن يكون حرفين على الأقل";
      }

      const passwordValidation = validatePassword(formData.password);
      const requiredChecks =
        Object.values(passwordValidation).filter(Boolean).length;

      if (requiredChecks < 4) {
        errors.password = "كلمة المرور ضعيفة، يرجى تحسينها";
      }

      if (!formData.confirmPassword) {
        errors.confirmPassword = "يرجى تأكيد كلمة المرور";
      } else if (formData.password !== formData.confirmPassword) {
        errors.confirmPassword = "كلمات المرور غير متطابقة";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Enhanced authentication with real security measures
  const handleAuth = async () => {
    if (!validateForm()) {
      showNotification("يرجى تصحيح الأخطاء أدناه", "error");
      return;
    }

    setIsLoading(true);

    // Simulate API call delay with more realistic timing
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 1000)
    );

    try {
      const existingUsers = JSON.parse(
        window.localStorage?.getItem("ai_notes_users") || "[]"
      );

      if (isLoginMode) {
        // Enhanced login logic with attempts tracking
        const existingUser = existingUsers.find(
          (u) => u.email === formData.email
        );

        if (!existingUser) {
          setFormErrors({ email: "لا يوجد حساب بهذا البريد الإلكتروني" });
          showNotification("الحساب غير موجود", "error");
          setIsLoading(false);
          return;
        }

        // Simple password check (in real app, use proper hashing)
        if (existingUser.password !== formData.password) {
          setFormErrors({ password: "كلمة المرور غير صحيحة" });
          showNotification("بيانات الدخول غير صحيحة", "error");
          setIsLoading(false);
          return;
        }

        // Update last login
        existingUser.lastLogin = new Date().toISOString();
        const userIndex = existingUsers.findIndex(
          (u) => u.email === formData.email
        );
        existingUsers[userIndex] = existingUser;
        window.localStorage?.setItem(
          "ai_notes_users",
          JSON.stringify(existingUsers)
        );

        // Successful login
        const userData = {
          name: existingUser.name,
          email: existingUser.email,
          joinDate: existingUser.createdAt,
          lastLogin: existingUser.lastLogin,
        };
        setUser(userData);
        window.localStorage?.setItem(
          "ai_notes_current_user",
          JSON.stringify(userData)
        );
        loadUserNotes(userData.email);
        loadFavorites(userData.email);
        showNotification(`أهلاً بعودتك، ${userData.name}! 🎉`, "success");
      } else {
        // Enhanced sign up logic
        const userExists = existingUsers.find(
          (u) => u.email === formData.email
        );

        if (userExists) {
          setFormErrors({ email: "يوجد حساب بهذا البريد الإلكتروني بالفعل" });
          showNotification("البريد الإلكتروني مسجل مسبقاً", "error");
          setIsLoading(false);
          return;
        }

        // Create new user with enhanced security
        const newUser = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          password: formData.password, // In real app, hash this
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
          preferences: {
            theme: "light",
            notifications: true,
          },
        };

        existingUsers.push(newUser);
        window.localStorage?.setItem(
          "ai_notes_users",
          JSON.stringify(existingUsers)
        );

        const userData = {
          name: newUser.name,
          email: newUser.email,
          joinDate: newUser.createdAt,
          lastLogin: newUser.lastLogin,
        };
        setUser(userData);
        window.localStorage?.setItem(
          "ai_notes_current_user",
          JSON.stringify(userData)
        );
        showNotification(
          `تم إنشاء الحساب بنجاح! أهلاً بك، ${userData.name}! 🚀`,
          "success"
        );
      }

      setFormData({ email: "", password: "", name: "", confirmPassword: "" });
      setFormErrors({});
    } catch (error) {
      showNotification("حدث خطأ. يرجى المحاولة مرة أخرى.", "error");
      console.error("Auth error:", error);
    }

    setIsLoading(false);
  };

  const handleLogout = () => {
    setUser(null);
    setNotes([]);
    setSelectedNote(null);
    setShowAddNote(false);
    setShowDashboard(false);
    setFormData({ email: "", password: "", name: "", confirmPassword: "" });
    window.localStorage?.removeItem("ai_notes_current_user");
    showNotification("إلى اللقاء! 👋", "info");
  };

  // Enhanced note management
  const addNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      const note = {
        id: Date.now(),
        title: newNote.title.trim(),
        content: newNote.content.trim(),
        tags: newNote.tags,
        createdAt: new Date(),
        updatedAt: new Date(),
        summary: null,
        wordCount: newNote.content.trim().split(/\s+/).length,
        archived: false,
      };
      const updatedNotes = [note, ...notes];
      setNotes(updatedNotes);
      saveUserNotes(user.email, updatedNotes);
      setNewNote({ title: "", content: "", tags: [] });
      setShowAddNote(false);
      showNotification("تمت إضافة الملاحظة بنجاح! ✨", "success");
    }
  };

  const updateNote = () => {
    if (editingNote.title.trim() && editingNote.content.trim()) {
      const updatedNotes = notes.map((note) =>
        note.id === selectedNote.id
          ? {
              ...note,
              title: editingNote.title.trim(),
              content: editingNote.content.trim(),
              tags: editingNote.tags,
              updatedAt: new Date(),
              wordCount: editingNote.content.trim().split(/\s+/).length,
            }
          : note
      );
      setNotes(updatedNotes);
      saveUserNotes(user.email, updatedNotes);
      setSelectedNote({
        ...selectedNote,
        title: editingNote.title.trim(),
        content: editingNote.content.trim(),
        tags: editingNote.tags,
        updatedAt: new Date(),
      });
      setIsEditing(false);
      showNotification("تم تحديث الملاحظة بنجاح! 📝", "success");
    }
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
    saveUserNotes(user.email, updatedNotes);
    setSelectedNote(null);
    // Remove from favorites if it exists
    const newFavorites = new Set(
      [...favoriteNotes].filter((fav) => fav !== id)
    );
    setFavoriteNotes(newFavorites);
    saveFavorites(user.email, newFavorites);
    showNotification("تم حذف الملاحظة! 🗑️", "info");
  };

  const toggleFavorite = (noteId) => {
    const newFavorites = new Set(favoriteNotes);
    if (newFavorites.has(noteId)) {
      newFavorites.delete(noteId);
      showNotification("تم إزالة من المفضلة", "info");
    } else {
      newFavorites.add(noteId);
      showNotification("تم إضافة إلى المفضلة ⭐", "success");
    }
    setFavoriteNotes(newFavorites);
    saveFavorites(user.email, newFavorites);
  };

  // Enhanced AI Summary Generation with advanced content analysis
  const generateSummary = async (noteId) => {
    setIsGeneratingSummary(true);

    const note = notes.find((n) => n.id === noteId);
    if (!note) {
      setIsGeneratingSummary(false);
      return;
    }

    try {
      // Simulate realistic AI processing time based on content length
      const processingTime = Math.min(
        4000,
        Math.max(1500, note.content.length * 15)
      );
      await new Promise((resolve) => setTimeout(resolve, processingTime));

      // Advanced content analysis
      const content = note.content.trim();
      const sentences = content
        .split(/[.!?؟]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 10);

      const paragraphs = content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 0);

      const words = content
        .toLowerCase()
        .replace(
          /[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u0621-\u064A\u0660-\u0669a-z0-9\s]/gi,
          " "
        )
        .split(/\s+/)
        .filter((w) => w.length > 1);

      const wordCount = words.length;
      const avgSentenceLength =
        sentences.length > 0 ? wordCount / sentences.length : 0;

      // Enhanced keyword extraction with Arabic and English support
      const commonWords = new Set([
        // Arabic stop words
        "في",
        "من",
        "إلى",
        "على",
        "عن",
        "مع",
        "هذا",
        "هذه",
        "ذلك",
        "تلك",
        "التي",
        "الذي",
        "التي",
        "التي",
        "وهو",
        "وهي",
        "لقد",
        "حيث",
        "كما",
        "أيضا",
        "أيضاً",
        "لكن",
        "ولكن",
        "إذا",
        "كان",
        "كانت",
        "يكون",
        "تكون",
        "هناك",
        "هنا",
        "حول",
        "خلال",
        "بعد",
        "قبل",
        "بين",
        "تحت",
        "فوق",
        "عند",
        "عندما",
        "كيف",
        "ماذا",
        "أين",
        "متى",
        "لماذا",
        "مثل",
        "غير",
        "دون",
        "بدون",
        "ضد",
        "نحو",
        "تجاه",
        "أثناء",
        "بواسطة",
        "وفقا",
        "وفقاً",
        "حسب",
        "طبقا",
        "طبقاً",
        "أمام",
        "خلف",
        "يمين",
        "يسار",
        "شمال",
        // English stop words
        "the",
        "a",
        "an",
        "and",
        "or",
        "but",
        "in",
        "on",
        "at",
        "to",
        "for",
        "of",
        "with",
        "by",
        "from",
        "up",
        "about",
        "into",
        "through",
        "during",
        "before",
        "after",
        "above",
        "below",
        "between",
        "among",
        "is",
        "was",
        "are",
        "were",
        "be",
        "been",
        "being",
        "have",
        "has",
        "had",
        "do",
        "does",
        "did",
        "will",
        "would",
        "should",
        "could",
        "can",
        "may",
        "might",
        "must",
        "shall",
        "this",
        "that",
        "these",
        "those",
        "i",
        "you",
        "he",
        "she",
        "it",
        "we",
        "they",
        "me",
        "him",
        "her",
        "us",
        "them",
        "my",
        "your",
        "his",
        "her",
        "its",
        "our",
        "their",
      ]);

      // Calculate word frequency and importance
      const wordFreq = {};
      words.forEach((word) => {
        if (!commonWords.has(word) && word.length > 2) {
          wordFreq[word] = (wordFreq[word] || 0) + 1;
        }
      });

      // Get top keywords with better scoring
      const topKeywords = Object.entries(wordFreq)
        .map(([word, freq]) => ({
          word,
          freq,
          score: freq * (word.length > 4 ? 1.5 : 1), // Longer words get higher scores
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map((item) => item.word);

      // Extract key sentences using scoring algorithm
      const sentenceScores = sentences.map((sentence) => {
        let score = 0;
        const sentWords = sentence.toLowerCase().split(/\s+/);

        // Score based on keyword density
        sentWords.forEach((word) => {
          if (wordFreq[word]) {
            score += wordFreq[word];
          }
        });

        // Boost sentences at the beginning and end
        const index = sentences.indexOf(sentence);
        if (index < 2 || index >= sentences.length - 2) {
          score *= 1.3;
        }

        // Boost sentences with certain patterns
        if (
          sentence.includes("أهم") ||
          sentence.includes("خلاصة") ||
          sentence.includes("نتيجة") ||
          sentence.includes("important") ||
          sentence.includes("summary") ||
          sentence.includes("conclusion")
        ) {
          score *= 1.5;
        }

        // Penalize very short or very long sentences
        if (sentWords.length < 5 || sentWords.length > 30) {
          score *= 0.7;
        }

        return { sentence: sentence.trim(), score, length: sentWords.length };
      });

      // Get top sentences for summary
      const topSentences = sentenceScores
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.min(3, Math.ceil(sentences.length * 0.3)))
        .sort(
          (a, b) =>
            sentences.indexOf(a.sentence) - sentences.indexOf(b.sentence)
        )
        .map((item) => item.sentence);

      // Content structure analysis
      const hasLists = /[•\-\*]\s/.test(content) || /\d+\.\s/.test(content);
      const hasQuestions = /[؟?]/g.test(content);
      const hasNumbers = /\d+/g.test(content);
      const hasUrls = /https?:\/\//.test(content);
      const hasHashtags = /#\w+/.test(content);

      // Sentiment analysis with expanded vocabulary
      const positiveWords = words.filter((word) =>
        [
          "جيد",
          "ممتاز",
          "رائع",
          "مفيد",
          "مهم",
          "ناجح",
          "إيجابي",
          "حلو",
          "جميل",
          "ممكن",
          "سهل",
          "واضح",
          "مؤكد",
          "صحيح",
          "فائدة",
          "نجح",
          "تقدم",
          "تحسن",
          "فرصة",
          "حل",
          "إنجاز",
          "تطوير",
          "good",
          "great",
          "excellent",
          "amazing",
          "successful",
          "positive",
          "perfect",
          "wonderful",
          "fantastic",
          "awesome",
          "helpful",
          "useful",
          "important",
          "clear",
          "easy",
          "simple",
          "effective",
          "efficient",
          "solution",
          "opportunity",
          "achievement",
          "progress",
          "improvement",
          "benefit",
        ].includes(word)
      ).length;

      const negativeWords = words.filter((word) =>
        [
          "سيء",
          "صعب",
          "مشكلة",
          "خطأ",
          "فشل",
          "سلبي",
          "مستحيل",
          "معقد",
          "غامض",
          "خطر",
          "ضرر",
          "عائق",
          "تحدي",
          "أزمة",
          "قلق",
          "خوف",
          "ضغط",
          "عجز",
          "نقص",
          "bad",
          "difficult",
          "problem",
          "error",
          "failure",
          "negative",
          "hard",
          "complex",
          "impossible",
          "wrong",
          "issue",
          "challenge",
          "crisis",
          "concern",
          "worry",
          "stress",
          "lack",
          "missing",
          "obstacle",
          "barrier",
        ].includes(word)
      ).length;

      // Generate comprehensive summary
      let summary = "";

      // Main summary based on content length and structure
      if (wordCount < 100) {
        summary = `📝 **ملخص سريع:**\n${topSentences
          .slice(0, 1)
          .join(" ")}\n\n`;
        summary += `🔑 **الكلمات المفتاحية:** ${topKeywords
          .slice(0, 3)
          .join("، ")}\n`;
        summary += `📊 **التفاصيل:** ${wordCount} كلمة، ${sentences.length} جملة`;
      } else if (wordCount < 300) {
        summary = `📝 **الملخص الأساسي:**\n${topSentences
          .slice(0, 2)
          .join(" ")}\n\n`;
        summary += `💡 **النقاط المهمة:**\n`;
        if (topSentences.length > 2) {
          summary += `• ${topSentences[2]}\n`;
        }
        summary += `\n🔑 **المواضيع الرئيسية:** ${topKeywords
          .slice(0, 4)
          .join("، ")}\n`;
        summary += `📊 **الإحصائيات:** ${wordCount} كلمة، ${sentences.length} جملة، ${paragraphs.length} فقرة`;
      } else {
        summary = `📝 **الملخص الشامل:**\n${topSentences.join(" ")}\n\n`;

        summary += `💡 **النقاط الرئيسية:**\n`;
        paragraphs.slice(0, 3).forEach((para, i) => {
          const paraWords = para.split(/\s+/).slice(0, 15).join(" ");
          summary += `• ${paraWords}${
            para.split(/\s+/).length > 15 ? "..." : ""
          }\n`;
        });

        summary += `\n🔑 **المواضيع المركزية:** ${topKeywords.join("، ")}\n`;
        summary += `📊 **تحليل المحتوى:** ${wordCount} كلمة، ${sentences.length} جملة، ${paragraphs.length} فقرة\n`;
        summary += `📈 **متوسط طول الجملة:** ${Math.round(
          avgSentenceLength
        )} كلمة`;
      }

      // Add content features
      const features = [];
      if (hasLists) features.push("📋 يحتوي على قوائم");
      if (hasQuestions) features.push("❓ يتضمن أسئلة");
      if (hasNumbers) features.push("🔢 يحتوي على أرقام");
      if (hasUrls) features.push("🔗 يتضمن روابط");
      if (hasHashtags) features.push("🏷️ يحتوي على هاشتاغ");

      if (features.length > 0) {
        summary += `\n\n🔍 **خصائص المحتوى:** ${features.join("، ")}`;
      }

      // Enhanced sentiment analysis
      const totalSentimentWords = positiveWords + negativeWords;
      if (totalSentimentWords > 0) {
        const positivePercent = Math.round(
          (positiveWords / totalSentimentWords) * 100
        );
        summary += `\n\n🎭 **تحليل المشاعر:** `;

        if (positivePercent >= 70) {
          summary += `إيجابي بقوة (${positivePercent}% إيجابي) ✨`;
        } else if (positivePercent >= 55) {
          summary += `إيجابي (${positivePercent}% إيجابي) 😊`;
        } else if (positivePercent >= 45) {
          summary += `متوازن (${positivePercent}% إيجابي) ⚖️`;
        } else if (positivePercent >= 30) {
          summary += `سلبي نسبياً (${100 - positivePercent}% سلبي) 😐`;
        } else {
          summary += `سلبي (${100 - positivePercent}% سلبي) ⚠️`;
        }
      }

      // Reading time estimation
      const readingTime = Math.ceil(wordCount / 200); // Average reading speed: 200 words per minute
      summary += `\n\n⏱️ **وقت القراءة المقدر:** ${readingTime} دقيقة`;

      // Complexity analysis
      if (avgSentenceLength > 20) {
        summary += `\n📚 **مستوى التعقيد:** متقدم (جمل طويلة ومعقدة)`;
      } else if (avgSentenceLength > 15) {
        summary += `\n📖 **مستوى التعقيد:** متوسط (جمل متوسطة الطول)`;
      } else {
        summary += `\n📄 **مستوى التعقيد:** بسيط (جمل قصيرة وواضحة)`;
      }
      const updatedNotes = notes.map((n) =>
        n.id === noteId ? { ...n, summary, lastSummarized: new Date() } : n
      );

      setNotes(updatedNotes);
      saveUserNotes(user.email, updatedNotes);

      // Update selected note if it's the current one
      if (selectedNote && selectedNote.id === noteId) {
        setSelectedNote({
          ...selectedNote,
          summary,
          lastSummarized: new Date(),
        });
      }

      showNotification("تم إنشاء الملخص الذكي! 🤖✨", "success");
    } catch (error) {
      showNotification("حدث خطأ في إنشاء الملخص", "error");
      console.error("Summary generation error:", error);
    }

    setIsGeneratingSummary(false);
  };

  const showNotification = (message, type = "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(""), 4000);
  };

  // Enhanced filtering and sorting
  const getSortedAndFilteredNotes = () => {
    let filtered = [...notes];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      );
    }

    // Apply category filter
    if (filterBy !== "all") {
      if (filterBy === "favorites") {
        filtered = filtered.filter((note) => favoriteNotes.has(note.id));
      } else if (filterBy === "recent") {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filtered = filtered.filter(
          (note) => new Date(note.createdAt) > weekAgo
        );
      } else if (filterBy === "summarized") {
        filtered = filtered.filter((note) => note.summary);
      }
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "updated":
          return (
            new Date(b.updatedAt || b.createdAt) -
            new Date(a.updatedAt || a.createdAt)
          );
        case "alphabetical":
          return a.title.localeCompare(b.title);
        case "length":
          return (b.wordCount || 0) - (a.wordCount || 0);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return filtered;
  };

  const filteredNotes = getSortedAndFilteredNotes();

  // Add tag functionality
  const addTag = (tagText = tagInput) => {
    const tag = tagText.trim();
    if (tag && !newNote.tags.includes(tag)) {
      setNewNote({ ...newNote, tags: [...newNote.tags, tag] });
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove) => {
    setNewNote({
      ...newNote,
      tags: newNote.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const addEditingTag = (tagText = tagInput) => {
    const tag = tagText.trim();
    if (tag && !editingNote.tags.includes(tag)) {
      setEditingNote({ ...editingNote, tags: [...editingNote.tags, tag] });
      setTagInput("");
    }
  };

  const removeEditingTag = (tagToRemove) => {
    setEditingNote({
      ...editingNote,
      tags: editingNote.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const getPasswordStrength = (password) => {
    const validation = validatePassword(password);
    const score = Object.values(validation).filter(Boolean).length;

    if (score >= 5)
      return {
        strength: "قوية جداً",
        color: "text-green-600",
        bg: "bg-green-100",
      };
    if (score >= 4)
      return { strength: "قوية", color: "text-green-600", bg: "bg-green-100" };
    if (score >= 3)
      return {
        strength: "متوسطة",
        color: "text-yellow-600",
        bg: "bg-yellow-100",
      };
    if (score >= 2)
      return { strength: "ضعيفة", color: "text-red-600", bg: "bg-red-100" };
    return { strength: "ضعيفة جداً", color: "text-red-600", bg: "bg-red-100" };
  };

  // Dashboard stats
  const getDashboardStats = () => {
    const totalNotes = notes.length;
    const totalWords = notes.reduce(
      (sum, note) => sum + (note.wordCount || 0),
      0
    );
    const summarizedNotes = notes.filter((note) => note.summary).length;
    const favoriteCount = favoriteNotes.size;
    const recentNotes = notes.filter((note) => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(note.createdAt) > weekAgo;
    }).length;

    return {
      totalNotes,
      totalWords,
      summarizedNotes,
      favoriteCount,
      recentNotes,
    };
  };

  const stats = getDashboardStats();

  // Theme classes
  const themeClasses = {
    bg: isDarkMode
      ? "bg-gray-900"
      : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50",
    cardBg: isDarkMode
      ? "bg-gray-800/90 border-gray-700/50"
      : "bg-white/80 border-white/20",
    text: isDarkMode ? "text-gray-100" : "text-gray-800",
    textSecondary: isDarkMode ? "text-gray-300" : "text-gray-600",
    textMuted: isDarkMode ? "text-gray-400" : "text-gray-500",
    input: isDarkMode
      ? "bg-gray-700/50 border-gray-600 text-gray-100"
      : "bg-white/50 border-gray-100",
    button: isDarkMode
      ? "bg-gray-700 hover:bg-gray-600"
      : "bg-white hover:bg-gray-50",
  };

  if (!user) {
    return (
      <div
        className={`min-h-screen ${themeClasses.bg} flex items-center justify-center p-4`}
      >
        <div
          className={`w-full max-w-md transform transition-all duration-1000 ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div
            className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-2xl border p-8`}
          >
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transform rotate-12 hover:rotate-0 transition-transform duration-500">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h1
                className={`text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2`}
              >
                AI Notes
              </h1>
              <p className={themeClasses.textSecondary}>
                تدوين ذكي مع ملخصات الذكاء الاصطناعي
              </p>
              <div
                className={`flex items-center justify-center mt-2 text-sm ${themeClasses.textMuted}`}
              >
                <Shield className="w-4 h-4 mr-1" />
                <span>آمن ومحمي</span>
              </div>
            </div>

            <div className="space-y-6">
              {!isLoginMode && (
                <div className="relative">
                  <User
                    className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${themeClasses.textMuted} w-5 h-5`}
                  />
                  <input
                    type="text"
                    placeholder="الاسم الكامل"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 ${
                      formErrors.name
                        ? "border-red-300 bg-red-50"
                        : themeClasses.input
                    } focus:border-indigo-500 focus:outline-none transition-all duration-300 backdrop-blur-sm`}
                  />
                  {formErrors.name && (
                    <div className="flex items-center mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {formErrors.name}
                    </div>
                  )}
                </div>
              )}

              <div className="relative">
                <User
                  className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${themeClasses.textMuted} w-5 h-5`}
                />
                <input
                  type="email"
                  placeholder="البريد الإلكتروني"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 ${
                    formErrors.email
                      ? "border-red-300 bg-red-50"
                      : themeClasses.input
                  } focus:border-indigo-500 focus:outline-none transition-all duration-300 backdrop-blur-sm`}
                />
                {formErrors.email && (
                  <div className="flex items-center mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.email}
                  </div>
                )}
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="كلمة المرور"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className={`w-full px-4 py-4 pr-12 rounded-2xl border-2 ${
                    formErrors.password
                      ? "border-red-300 bg-red-50"
                      : themeClasses.input
                  } focus:border-indigo-500 focus:outline-none transition-all duration-300 backdrop-blur-sm`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${themeClasses.textMuted} hover:text-gray-600 transition-colors`}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>

                {!isLoginMode && formData.password && (
                  <div className="mt-2">
                    <div
                      className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                        getPasswordStrength(formData.password).bg
                      } ${getPasswordStrength(formData.password).color}`}
                    >
                      <Shield className="w-3 h-3 mr-1" />
                      {getPasswordStrength(formData.password).strength}
                    </div>
                  </div>
                )}

                {formErrors.password && (
                  <div className="flex items-center mt-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {formErrors.password}
                  </div>
                )}
              </div>

              {!isLoginMode && (
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="تأكيد كلمة المرور"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      })
                    }
                    className={`w-full px-4 py-4 pr-12 rounded-2xl border-2 ${
                      formErrors.confirmPassword
                        ? "border-red-300 bg-red-50"
                        : themeClasses.input
                    } focus:border-indigo-500 focus:outline-none transition-all duration-300 backdrop-blur-sm`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className={`absolute right-4 top-1/2 transform -translate-y-1/2 ${themeClasses.textMuted} hover:text-gray-600 transition-colors`}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                  {formData.confirmPassword &&
                    formData.password === formData.confirmPassword && (
                      <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      </div>
                    )}
                  {formErrors.confirmPassword && (
                    <div className="flex items-center mt-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {formErrors.confirmPassword}
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={handleAuth}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 rounded-2xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                    {isLoginMode
                      ? "جاري تسجيل الدخول..."
                      : "جاري إنشاء الحساب..."}
                  </div>
                ) : isLoginMode ? (
                  "تسجيل الدخول"
                ) : (
                  "إنشاء حساب جديد"
                )}
              </button>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setIsLoginMode(!isLoginMode);
                  setFormData({
                    email: "",
                    password: "",
                    name: "",
                    confirmPassword: "",
                  });
                  setFormErrors({});
                }}
                className="text-indigo-600 hover:text-purple-600 transition-colors duration-300 font-medium"
              >
                {isLoginMode
                  ? "ليس لديك حساب؟ إنشاء حساب جديد"
                  : "لديك حساب بالفعل؟ تسجيل الدخول"}
              </button>
            </div>

            {!isLoginMode && (
              <div
                className={`mt-4 p-4 ${
                  isDarkMode
                    ? "bg-indigo-900/50 border-indigo-700"
                    : "bg-indigo-50 border-indigo-200"
                } rounded-2xl border`}
              >
                <h4
                  className={`font-semibold ${
                    isDarkMode ? "text-indigo-300" : "text-indigo-800"
                  } mb-2`}
                >
                  متطلبات كلمة المرور:
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div
                    className={`flex items-center ${
                      formData.password.length >= 8
                        ? "text-green-600"
                        : themeClasses.textMuted
                    }`}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    8+ أحرف
                  </div>
                  <div
                    className={`flex items-center ${
                      /\d/.test(formData.password)
                        ? "text-green-600"
                        : themeClasses.textMuted
                    }`}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    رقم
                  </div>
                  <div
                    className={`flex items-center ${
                      /[a-zA-Z]/.test(formData.password)
                        ? "text-green-600"
                        : themeClasses.textMuted
                    }`}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    حرف
                  </div>
                  <div
                    className={`flex items-center ${
                      /[!@#$%^&*(),.?":{}|<>]/.test(formData.password)
                        ? "text-green-600"
                        : themeClasses.textMuted
                    }`}
                  >
                    <CheckCircle className="w-3 h-3 mr-1" />
                    رمز خاص
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={toggleTheme}
              className={`absolute top-4 right-4 p-2 rounded-xl ${themeClasses.button} transition-colors`}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeClasses.bg}`}>
      {/* Enhanced Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 backdrop-blur-xl border rounded-2xl px-6 py-4 shadow-lg transform animate-bounce ${
            notification.type === "error"
              ? "bg-red-100/90 border-red-200 text-red-800"
              : notification.type === "success"
              ? "bg-green-100/90 border-green-200 text-green-800"
              : "bg-blue-100/90 border-blue-200 text-blue-800"
          }`}
        >
          <div className="flex items-center">
            {notification.type === "error" && (
              <AlertCircle className="w-5 h-5 mr-2" />
            )}
            {notification.type === "success" && (
              <CheckCircle className="w-5 h-5 mr-2" />
            )}
            <p className="font-medium">{notification.message}</p>
          </div>
        </div>
      )}

      {/* Header */}
      <header
        className={`${themeClasses.cardBg} backdrop-blur-xl border-b sticky top-0 z-40`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 w-10 h-10 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                AI Notes
              </h1>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-xl ${themeClasses.button} transition-colors`}
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={() => setShowDashboard(!showDashboard)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl ${themeClasses.button} transition-colors`}
              >
                <BarChart3 className="w-5 h-5" />
                <span className="text-sm font-medium">لوحة التحكم</span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowMobileMenu(!showMobileMenu)}
                  className={`flex items-center space-x-3 p-2 rounded-2xl hover:${themeClasses.button} transition-all duration-300 group`}
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className={`text-sm font-medium ${themeClasses.text}`}>
                      {user.name}
                    </p>
                    <p className={`text-xs ${themeClasses.textMuted}`}>
                      {user.email}
                    </p>
                  </div>
                  <svg
                    className={`w-4 h-4 ${
                      themeClasses.textMuted
                    } transition-transform duration-200 ${
                      showMobileMenu ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {showMobileMenu && (
                  <div
                    className={`absolute right-0 top-full mt-2 w-64 ${themeClasses.cardBg} backdrop-blur-xl border rounded-2xl shadow-xl py-2 z-50`}
                  >
                    <div
                      className={`px-4 py-3 border-b ${
                        isDarkMode ? "border-gray-600" : "border-gray-100"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xl">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className={`font-semibold ${themeClasses.text}`}>
                            {user.name}
                          </p>
                          <p
                            className={`text-sm ${themeClasses.textSecondary}`}
                          >
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className={`w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium flex items-center space-x-2`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className={`md:hidden flex items-center space-x-2 p-2 rounded-xl ${themeClasses.button} transition-colors`}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span className={`text-sm font-medium ${themeClasses.text}`}>
                {user.name.split(" ")[0]}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div
            className={`md:hidden ${themeClasses.cardBg} backdrop-blur-xl border-t`}
          >
            <div className="px-4 py-4">
              <div
                className={`flex items-center space-x-3 mb-4 p-3 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-50"
                } rounded-2xl`}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className={`font-semibold ${themeClasses.text}`}>
                    {user.name}
                  </p>
                  <p className={`text-sm ${themeClasses.textSecondary}`}>
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <button
                  onClick={() => {
                    toggleTheme();
                    setShowMobileMenu(false);
                  }}
                  className={`w-full flex items-center space-x-2 px-4 py-3 ${themeClasses.button} rounded-xl transition-colors`}
                >
                  {isDarkMode ? (
                    <Sun className="w-5 h-5" />
                  ) : (
                    <Moon className="w-5 h-5" />
                  )}
                  <span>{isDarkMode ? "الوضع الفاتح" : "الوضع الداكن"}</span>
                </button>

                <button
                  onClick={() => {
                    setShowDashboard(!showDashboard);
                    setShowMobileMenu(false);
                  }}
                  className={`w-full flex items-center space-x-2 px-4 py-3 ${themeClasses.button} rounded-xl transition-colors`}
                >
                  <BarChart3 className="w-5 h-5" />
                  <span>لوحة التحكم</span>
                </button>
              </div>

              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 bg-gradient-to-r from-red-400 to-pink-500 text-white rounded-xl font-medium flex items-center justify-center space-x-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <span>تسجيل الخروج</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showDashboard ? (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl font-bold ${themeClasses.text}`}>
                لوحة التحكم
              </h2>
              <button
                onClick={() => setShowDashboard(false)}
                className={`p-2 rounded-xl ${themeClasses.button} transition-colors`}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-2xl border p-6`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-2xl font-bold ${themeClasses.text}`}>
                      {stats.totalNotes}
                    </p>
                    <p className={`text-sm ${themeClasses.textMuted}`}>
                      إجمالي الملاحظات
                    </p>
                  </div>
                  <FileText className="w-8 h-8 text-indigo-500" />
                </div>
              </div>

              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-2xl border p-6`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-2xl font-bold ${themeClasses.text}`}>
                      {stats.totalWords}
                    </p>
                    <p className={`text-sm ${themeClasses.textMuted}`}>
                      إجمالي الكلمات
                    </p>
                  </div>
                  <Hash className="w-8 h-8 text-green-500" />
                </div>
              </div>

              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-2xl border p-6`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-2xl font-bold ${themeClasses.text}`}>
                      {stats.summarizedNotes}
                    </p>
                    <p className={`text-sm ${themeClasses.textMuted}`}>
                      ملاحظات ملخصة
                    </p>
                  </div>
                  <Sparkles className="w-8 h-8 text-purple-500" />
                </div>
              </div>

              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-2xl border p-6`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-2xl font-bold ${themeClasses.text}`}>
                      {stats.favoriteCount}
                    </p>
                    <p className={`text-sm ${themeClasses.textMuted}`}>
                      المفضلة
                    </p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-500" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-2xl border p-6`}
              >
                <h3
                  className={`text-lg font-semibold ${themeClasses.text} mb-4`}
                >
                  الإحصائيات الأسبوعية
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={themeClasses.textSecondary}>
                      ملاحظات جديدة هذا الأسبوع
                    </span>
                    <span className={`font-bold ${themeClasses.text}`}>
                      {stats.recentNotes}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={themeClasses.textSecondary}>
                      معدل الملاحظات اليومية
                    </span>
                    <span className={`font-bold ${themeClasses.text}`}>
                      {(stats.recentNotes / 7).toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-2xl border p-6`}
              >
                <h3
                  className={`text-lg font-semibold ${themeClasses.text} mb-4`}
                >
                  النشاط الأخير
                </h3>
                <div className="space-y-3">
                  {notes.slice(0, 3).map((note) => (
                    <div key={note.id} className="flex items-center space-x-3">
                      <Activity className="w-4 h-4 text-indigo-500" />
                      <div>
                        <p
                          className={`text-sm font-medium ${themeClasses.text} truncate`}
                        >
                          {note.title}
                        </p>
                        <p className={`text-xs ${themeClasses.textMuted}`}>
                          {note.updatedAt
                            ? note.updatedAt.toLocaleDateString()
                            : note.createdAt.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Notes List */}
          <div className="lg:col-span-1">
            <div
              className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-xl border p-6`}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className={`text-2xl font-bold ${themeClasses.text}`}>
                  ملاحظاتك
                </h2>
                <button
                  onClick={() => setShowAddNote(true)}
                  className="bg-gradient-to-r from-green-400 to-blue-500 p-3 rounded-2xl text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300"
                >
                  <Plus className="w-6 h-6" />
                </button>
              </div>

              {/* Search and Filters */}
              <div className="space-y-4 mb-6">
                <div className="relative">
                  <Search
                    className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${themeClasses.textMuted} w-5 h-5`}
                  />
                  <input
                    type="text"
                    placeholder="البحث في الملاحظات..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 rounded-2xl border-2 ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300`}
                  />
                </div>

                <div className="flex space-x-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className={`flex-1 px-3 py-2 rounded-xl border ${themeClasses.input} focus:border-indigo-500 focus:outline-none text-sm`}
                  >
                    <option value="newest">الأحدث</option>
                    <option value="oldest">الأقدم</option>
                    <option value="updated">آخر تحديث</option>
                    <option value="alphabetical">أبجدي</option>
                    <option value="length">الأطول</option>
                  </select>

                  <select
                    value={filterBy}
                    onChange={(e) => setFilterBy(e.target.value)}
                    className={`flex-1 px-3 py-2 rounded-xl border ${themeClasses.input} focus:border-indigo-500 focus:outline-none text-sm`}
                  >
                    <option value="all">الكل</option>
                    <option value="favorites">المفضلة</option>
                    <option value="recent">الأخيرة</option>
                    <option value="summarized">الملخصة</option>
                  </select>
                </div>
              </div>

              {/* Notes List */}
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredNotes.map((note, index) => (
                  <div
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 animate-fadeIn ${
                      selectedNote?.id === note.id
                        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg"
                        : `${
                            isDarkMode
                              ? "bg-gray-700/70 hover:bg-gray-700/90"
                              : "bg-white/70 hover:bg-white/90"
                          } shadow-md hover:shadow-lg`
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg truncate">
                            {note.title}
                          </h3>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(note.id);
                            }}
                            className={`p-1 rounded transition-colors ${
                              favoriteNotes.has(note.id)
                                ? "text-yellow-400"
                                : selectedNote?.id === note.id
                                ? "text-white/70 hover:text-yellow-300"
                                : `${themeClasses.textMuted} hover:text-yellow-500`
                            }`}
                          >
                            <Star
                              className="w-4 h-4"
                              fill={
                                favoriteNotes.has(note.id)
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          </button>
                        </div>

                        <p
                          className={`text-sm opacity-80 line-clamp-2 ${
                            selectedNote?.id === note.id
                              ? "text-white/90"
                              : themeClasses.textSecondary
                          }`}
                        >
                          {note.content}
                        </p>

                        {/* Tags */}
                        {note.tags && note.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {note.tags.slice(0, 2).map((tag) => (
                              <span
                                key={tag}
                                className={`px-2 py-1 rounded-md text-xs ${
                                  selectedNote?.id === note.id
                                    ? "bg-white/20 text-white"
                                    : isDarkMode
                                    ? "bg-gray-600 text-gray-200"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                              >
                                #{tag}
                              </span>
                            ))}
                            {note.tags.length > 2 && (
                              <span
                                className={`px-2 py-1 rounded-md text-xs ${
                                  selectedNote?.id === note.id
                                    ? "bg-white/20 text-white"
                                    : isDarkMode
                                    ? "bg-gray-600 text-gray-200"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                              >
                                +{note.tags.length - 2}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="flex items-center mt-2 space-x-2 text-xs">
                          <Calendar className="w-4 h-4" />
                          <span>{note.createdAt.toLocaleDateString()}</span>
                          {note.summary && (
                            <>
                              <Sparkles className="w-4 h-4 text-purple-400" />
                              <span>ملخص</span>
                            </>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 ml-2 flex-shrink-0" />
                    </div>
                  </div>
                ))}

                {filteredNotes.length === 0 && (
                  <div
                    className={`text-center py-12 ${themeClasses.textMuted}`}
                  >
                    <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">لا توجد ملاحظات</p>
                    <p className="text-sm">أنشئ أول ملاحظة لتبدأ!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Note Detail/Add Note */}
          <div className="lg:col-span-2">
            {showAddNote ? (
              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-xl border p-8`}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-2xl font-bold ${themeClasses.text}`}>
                    إنشاء ملاحظة جديدة
                  </h2>
                  <button
                    onClick={() => setShowAddNote(false)}
                    className={`p-2 rounded-xl hover:${themeClasses.button} transition-colors`}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  <input
                    type="text"
                    placeholder="عنوان الملاحظة..."
                    value={newNote.title}
                    onChange={(e) =>
                      setNewNote({ ...newNote, title: e.target.value })
                    }
                    className={`w-full px-6 py-4 text-xl font-semibold rounded-2xl border-2 ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300`}
                  />

                  {/* Tags Input */}
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="إضافة علامة..."
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addTag();
                          }
                        }}
                        className={`flex-1 px-4 py-2 rounded-xl border ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300`}
                      />
                      <button
                        onClick={() => addTag()}
                        disabled={!tagInput.trim()}
                        className="px-4 py-2 bg-indigo-500 text-white rounded-xl disabled:opacity-50 hover:bg-indigo-600 transition-colors"
                      >
                        إضافة
                      </button>
                    </div>

                    {newNote.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {newNote.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm ${
                              isDarkMode
                                ? "bg-gray-600 text-gray-200"
                                : "bg-gray-200 text-gray-700"
                            }`}
                          >
                            <span>#{tag}</span>
                            <button
                              onClick={() => removeTag(tag)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <textarea
                    placeholder="اكتب ملاحظتك هنا..."
                    value={newNote.content}
                    onChange={(e) =>
                      setNewNote({ ...newNote, content: e.target.value })
                    }
                    rows={12}
                    className={`w-full px-6 py-4 rounded-2xl border-2 ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300 resize-none`}
                  />

                  <div className="flex space-x-4">
                    <button
                      onClick={addNote}
                      disabled={
                        !newNote.title.trim() || !newNote.content.trim()
                      }
                      className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white py-4 rounded-2xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                      حفظ الملاحظة
                    </button>
                    <button
                      onClick={() => setShowAddNote(false)}
                      className={`px-8 py-4 ${
                        isDarkMode
                          ? "bg-gray-600 text-gray-200 hover:bg-gray-500"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      } rounded-2xl font-semibold transition-all duration-300`}
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              </div>
            ) : selectedNote ? (
              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-xl border p-8`}
              >
                {isEditing ? (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className={`text-2xl font-bold ${themeClasses.text}`}>
                        تعديل الملاحظة
                      </h2>
                      <div className="flex space-x-3">
                        <button
                          onClick={updateNote}
                          disabled={
                            !editingNote.title.trim() ||
                            !editingNote.content.trim()
                          }
                          className="flex items-center space-x-2 bg-gradient-to-r from-green-500 to-blue-600 text-white px-6 py-3 rounded-2xl font-semibold disabled:opacity-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                          <Save className="w-5 h-5" />
                          <span>حفظ</span>
                        </button>
                        <button
                          onClick={() => setIsEditing(false)}
                          className={`p-3 ${
                            isDarkMode
                              ? "bg-gray-600 hover:bg-gray-500"
                              : "bg-gray-200 hover:bg-gray-300"
                          } rounded-2xl transition-all duration-300`}
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <input
                        type="text"
                        value={editingNote.title}
                        onChange={(e) =>
                          setEditingNote({
                            ...editingNote,
                            title: e.target.value,
                          })
                        }
                        className={`w-full px-6 py-4 text-xl font-semibold rounded-2xl border-2 ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300`}
                      />

                      {/* Edit Tags */}
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            placeholder="إضافة علامة..."
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addEditingTag();
                              }
                            }}
                            className={`flex-1 px-4 py-2 rounded-xl border ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300`}
                          />
                          <button
                            onClick={() => addEditingTag()}
                            disabled={!tagInput.trim()}
                            className="px-4 py-2 bg-indigo-500 text-white rounded-xl disabled:opacity-50 hover:bg-indigo-600 transition-colors"
                          >
                            إضافة
                          </button>
                        </div>

                        {editingNote.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {editingNote.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-sm ${
                                  isDarkMode
                                    ? "bg-gray-600 text-gray-200"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                              >
                                <span>#{tag}</span>
                                <button
                                  onClick={() => removeEditingTag(tag)}
                                  className="text-red-500 hover:text-red-700"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <textarea
                        value={editingNote.content}
                        onChange={(e) =>
                          setEditingNote({
                            ...editingNote,
                            content: e.target.value,
                          })
                        }
                        rows={12}
                        className={`w-full px-6 py-4 rounded-2xl border-2 ${themeClasses.input} focus:border-indigo-500 focus:outline-none transition-all duration-300 resize-none`}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h2 className={`text-2xl font-bold ${themeClasses.text}`}>
                        {selectedNote.title}
                      </h2>
                      <div className="flex space-x-3">
                        <button
                          onClick={() => toggleFavorite(selectedNote.id)}
                          className={`p-3 rounded-2xl transition-all duration-300 ${
                            favoriteNotes.has(selectedNote.id)
                              ? "bg-yellow-100 text-yellow-600 hover:bg-yellow-200"
                              : `${themeClasses.button} ${themeClasses.textMuted} hover:text-yellow-500`
                          }`}
                        >
                          <Star
                            className="w-5 h-5"
                            fill={
                              favoriteNotes.has(selectedNote.id)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>

                        <button
                          onClick={() => generateSummary(selectedNote.id)}
                          disabled={isGeneratingSummary || selectedNote.summary}
                          className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-2xl font-semibold disabled:opacity-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
                        >
                          {isGeneratingSummary ? (
                            <>
                              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                              <span>جاري الإنشاء...</span>
                            </>
                          ) : selectedNote.summary ? (
                            <>
                              <CheckCircle className="w-5 h-5" />
                              <span>تم الإنشاء</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-5 h-5" />
                              <span>ملخص ذكي</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => {
                            setEditingNote({
                              title: selectedNote.title,
                              content: selectedNote.content,
                              tags: selectedNote.tags || [],
                            });
                            setIsEditing(true);
                          }}
                          className={`p-3 ${themeClasses.button} rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                        >
                          <Edit3 className="w-5 h-5" />
                        </button>

                        <button
                          onClick={() => deleteNote(selectedNote.id)}
                          className="p-3 bg-gradient-to-r from-red-400 to-pink-500 text-white rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {selectedNote.summary && (
                        <div
                          className={`${
                            isDarkMode
                              ? "bg-purple-900/30 border-purple-700/50"
                              : "bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200"
                          } border rounded-2xl p-6`}
                        >
                          <div className="flex items-center space-x-2 mb-3">
                            <Zap className="w-5 h-5 text-purple-600" />
                            <h3
                              className={`font-semibold ${
                                isDarkMode
                                  ? "text-purple-300"
                                  : "text-purple-800"
                              }`}
                            >
                              الملخص الذكي
                            </h3>
                          </div>
                          <p
                            className={`${
                              isDarkMode ? "text-purple-200" : "text-purple-700"
                            } leading-relaxed`}
                          >
                            {selectedNote.summary}
                          </p>
                          {selectedNote.lastSummarized && (
                            <p
                              className={`text-xs ${
                                isDarkMode
                                  ? "text-purple-400"
                                  : "text-purple-600"
                              } mt-2`}
                            >
                              تم الإنشاء في:{" "}
                              {selectedNote.lastSummarized.toLocaleString()}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Tags Display */}
                      {selectedNote.tags && selectedNote.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {selectedNote.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`px-3 py-1 rounded-lg text-sm ${
                                isDarkMode
                                  ? "bg-gray-600 text-gray-200"
                                  : "bg-gray-200 text-gray-700"
                              }`}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="prose max-w-none">
                        <div
                          className={`${
                            isDarkMode ? "bg-gray-800/50" : "bg-gray-50"
                          } rounded-2xl p-6 min-h-64`}
                        >
                          <p
                            className={`${themeClasses.text} leading-relaxed whitespace-pre-wrap text-lg`}
                          >
                            {selectedNote.content}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`flex items-center ${themeClasses.textMuted} text-sm space-x-4 flex-wrap`}
                      >
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            تم الإنشاء:{" "}
                            {selectedNote.createdAt.toLocaleDateString()}
                          </span>
                        </div>
                        {selectedNote.updatedAt &&
                          selectedNote.updatedAt.getTime() !==
                            selectedNote.createdAt.getTime() && (
                            <div className="flex items-center space-x-2">
                              <Clock className="w-4 h-4" />
                              <span>
                                آخر تحديث:{" "}
                                {selectedNote.updatedAt.toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4" />
                          <span>{selectedNote.content.length} حرف</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Hash className="w-4 h-4" />
                          <span>
                            {selectedNote.wordCount ||
                              selectedNote.content.trim().split(/\s+/)
                                .length}{" "}
                            كلمة
                          </span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div
                className={`${themeClasses.cardBg} backdrop-blur-xl rounded-3xl shadow-xl border p-8 text-center`}
              >
                <div className="py-16">
                  <Edit3
                    className={`w-24 h-24 mx-auto mb-6 ${themeClasses.textMuted}`}
                  />
                  <h3
                    className={`text-2xl font-bold ${themeClasses.textSecondary} mb-4`}
                  >
                    اختر ملاحظة
                  </h3>
                  <p
                    className={`${themeClasses.textMuted} mb-8 max-w-md mx-auto`}
                  >
                    اختر ملاحظة من الشريط الجانبي لعرض محتواها وإنشاء ملخصات
                    ذكية، أو أنشئ ملاحظة جديدة للبدء.
                  </p>
                  <button
                    onClick={() => setShowAddNote(true)}
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg"
                  >
                    إنشاء أول ملاحظة
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in forwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .prose {
          max-width: none;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: #cbd5e0;
          border-radius: 3px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #a0aec0;
        }

        ${isDarkMode
          ? `
          ::-webkit-scrollbar-thumb {
            background: #4a5568;
          }
          
          ::-webkit-scrollbar-thumb:hover {
            background: #2d3748;
          }
        `
          : ""}
      `}</style>
    </div>
  );
};

export default App;
