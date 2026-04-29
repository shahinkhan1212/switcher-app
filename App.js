// // import React, { useState } from "react";
// // import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from "react-native";

// // export default function ThemeSwitcher() {
// //   const [isDark, setIsDark] = useState(false);

// //   const theme = {
// //     background: isDark ? "#121212" : "#F4F6FA",
// //     card: isDark ? "#1E1E1E" : "#FFFFFF",
// //     text: isDark ? "#FFFFFF" : "#000000",
// //     button: isDark ? "#4F46E5" : "#111827",
// //   };

// //   return (
// //     <View style={[styles.container, { backgroundColor: theme.background }]}>
// //       <StatusBar
// //         backgroundColor={theme.background}
// //         barStyle={isDark ? "light-content" : "dark-content"}
// //       />

// //       <Text style={[styles.title, { color: theme.text }]}>
// //         Theme Switcher
// //       </Text>

// //       <View style={[styles.card, { backgroundColor: theme.card }]}>
// //         <Text style={[styles.cardText, { color: theme.text }]}>
// //           .
// //         </Text>
// //       </View>

// //       <TouchableOpacity
// //         style={[styles.button, { backgroundColor: theme.button }]}
// //         onPress={() => setIsDark(!isDark)}
// //       >
// //         <Text style={styles.buttonText}>
// //           Switch to {isDark ? "Light" : "Dark"} Mode
// //         </Text>
// //       </TouchableOpacity>
// //     </View>
// //   );
// // }
// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //     padding: 20,
// //   },
// //   title: {
// //     fontSize: 32,
// //     fontWeight: "bold",
// //     marginBottom: 30,
// //   },
// //   card: {
// //     width: "100%",
// //     padding: 20,
// //     borderRadius: 16,
// //     marginBottom: 30,
// //     elevation: 5,
// //   },
// //   cardText: {
// //     fontSize: 16,
// //     textAlign: "center",
// //   },
// //   button: {
// //     paddingVertical: 14,
// //     paddingHorizontal: 30,
// //     borderRadius: 30,
// //   },
// //   buttonText: {
// //     color: "#FFFFFF",
// //     fontSize: 16,
// //     fontWeight: "600",
// //   },
// // });

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   FlatList,
//   StyleSheet,
// } from "react-native";

// export default function ProductList() {
//   const products = [
//     { id: 1, name: "Wireless Mouse", price: 799 },
//     { id: 2, name: "Bluetooth Headphones", price: 1999 },
//     { id: 3, name: "Smart Watch", price: 3499 },
//     { id: 4, name: "Power Bank", price: 1299 },
//     { id: 5, name: "USB-C Cable", price: 399 },
//   ];

//   const [cart, setCart] = useState([]);

//   const addToCart = (product) => {
//     const alreadyAdded = cart.find((item) => item.id === product.id);
//     if (!alreadyAdded) {
//       setCart([...cart, product]);
//     }
//   };

//   const clearCart = () => {
//     setCart([]);
//   };

//   const renderItem = ({ item }) => {
//     const inCart = cart.some((p) => p.id === item.id);

//     return (
//       <View style={styles.card}>
//         <View>
//           <Text style={styles.productName}>{item.name}</Text>
//           <Text style={styles.price}>₹ {item.price}</Text>
//         </View>

//         <TouchableOpacity
//           style={[
//             styles.cartBtn,
//             inCart && styles.disabledBtn,
//           ]}
//           disabled={inCart}
//           onPress={() => addToCart(item)}
//         >
//           <Text style={styles.cartText}>
//             {inCart ? "Added" : "Add to Cart"}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.title}>Products</Text>
//         <Text style={styles.cartCount}>🛒 {cart.length}</Text>
//       </View>

//       {/* Product List */}
//       <FlatList
//         data={products}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={renderItem}
//         contentContainerStyle={{ paddingBottom: 20 }}
//       />

//       {/* Clear Cart */}
//       {cart.length > 0 && (
//         <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
//           <Text style={styles.clearText}>Clear Cart</Text>
//         </TouchableOpacity>
//       )}
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F4F6FA",
//     padding: 20,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: "bold",
//   },
//   cartCount: {
//     fontSize: 20,
//     fontWeight: "600",
//   },
//   card: {
//     backgroundColor: "#FFFFFF",
//     padding: 16,
//     borderRadius: 14,
//     marginBottom: 14,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     elevation: 4,
//   },
//   productName: {
//     fontSize: 18,
//     fontWeight: "500",
//   },
//   price: {
//     fontSize: 14,
//     color: "#555",
//     marginTop: 4,
//   },
//   cartBtn: {
//     backgroundColor: "#4F46E5",
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 20,
//   },
//   disabledBtn: {
//     backgroundColor: "#9CA3AF",
//   },
//   cartText: {
//     color: "#fff",
//     fontWeight: "600",
//   },
//   clearBtn: {
//     backgroundColor: "#EF4444",
//     padding: 14,
//     borderRadius: 14,
//     marginTop: 10,
//   },
//   clearText: {
//     color: "#fff",
//     textAlign: "center",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });



import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const questions = [
  {
    question: "What is React Native?",
    options: ["Web framework", "Mobile framework", "Database", "OS"],
    correctAnswer: "Mobile framework",
  },
  {
    question: "Which hook is used for state?",
    options: ["useRef", "useEffect", "useState", "useMemo"],
    correctAnswer: "useState",
  },
  {
    question: "React Native uses which language?",
    options: ["Java", "Python", "JavaScript", "C++"],
    correctAnswer: "JavaScript",
  },
  {
    question: "Which component is used for text?",
    options: ["<Div>", "<Span>", "<Text>", "<P>"],
    correctAnswer: "<Text>",
  },
  {
    question: "Who developed React Native?",
    options: ["Google", "Microsoft", "Facebook", "Apple"],
    correctAnswer: "Facebook",
  },
];

export default function QuizApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionPress = (option) => {
    if (selectedOption) return;

    setSelectedOption(option);

    if (option === questions[currentIndex].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex(currentIndex + 1);
        setSelectedOption(null);
      } else {
        setShowResult(true);
      }
    }, 1000);
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Quiz Completed 🎉</Text>
        <Text style={styles.score}>
          Your Score: {score} / {questions.length}
        </Text>

        <TouchableOpacity style={styles.restartBtn} onPress={restartQuiz}>
          <Text style={styles.restartText}>Restart Quiz</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>
        Question {currentIndex + 1} / {questions.length}
      </Text>

      <Text style={styles.question}>{currentQuestion.question}</Text>

      {currentQuestion.options.map((option, index) => {
        const isCorrect = option === currentQuestion.correctAnswer;
        const isSelected = option === selectedOption;

        let optionStyle = styles.option;

        if (selectedOption) {
          if (isSelected && isCorrect) optionStyle = styles.correct;
          else if (isSelected && !isCorrect) optionStyle = styles.wrong;
          else if (isCorrect) optionStyle = styles.correct;
        }

        return (
          <TouchableOpacity
            key={index}
            style={optionStyle}
            onPress={() => handleOptionPress(option)}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  progress: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
  },
  question: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
  },
  option: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  optionText: {
    fontSize: 16,
  },
  correct: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  wrong: {
    backgroundColor: "#EF4444",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  score: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  restartBtn: {
    backgroundColor: "#4F46E5",
    padding: 14,
    borderRadius: 30,
  },
  restartText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});
