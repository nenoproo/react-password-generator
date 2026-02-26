import { useState, useEffect } from 'react';
import { FaRegCopy } from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa6';
import CustomCheckbox from './components/CustomCheckbox.tsx';

type Strength = 'Too Weak' | 'Weak' | 'Medium' | 'Strong';

const App = () => {
  const [length, setLength] = useState(10); // Почетна (дифолт) должина на пасвордот на прв рендер
  const [options, setOptions] = useState({
    // Почетна состојба: ниту една опција не е селектирана
    uppercase: false,
    lowercase: false,
    numbers: false,
    symbols: false,
  });

  const [password, setPassword] = useState(''); // Генерираниот пасворд, иницијално е празен
  const [copiedMsg, setCopiedMsg] = useState(false);

  const selectedCheckboxesCount = Object.values(options).filter(Boolean).length; // враќа конкретен број
  let score = 0;
  score += selectedCheckboxesCount;

  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (length >= 16) score += 1;

 
  let strengthLabel: Strength = 'Too Weak'; // Го типизираме
  // Со овој иф стејтмент само една вредност ќе се земе
  if (score <= 1) strengthLabel = 'Too Weak';
  else if (score <= 3) strengthLabel = 'Weak';
  else if (score <= 5) strengthLabel = 'Medium';
  else strengthLabel = 'Strong';

  // Мапа што дефинира кои bars се активни и со која боја според нивото на сигурност
  const strengthBars: Record<Strength, string[]> = {
    'Too Weak': ['var( --color-strength-too-weak)', '', '', ''],
    'Weak': ['var(--color-strength-weak)', 'var(--color-strength-weak)', '', ''],
    'Medium': [
      'var( --color-strength-medium)',
      'var( --color-strength-medium)',
      'var( --color-strength-medium)',
      '',
    ],
    'Strong': [
      'var(--color-accent)',
      'var(--color-accent)',
      'var(--color-accent)',
      'var(--color-accent)',
    ],
  };

  // function for generating password
  const generatePassword = () => {
    // console.log(options); // на повик на функцијава тестирам дали се избрани точните checkboxes

    let chars = '';
    // Треба посебни if-ови
    if (options.uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; // ако е селектирана опцијата за големи букви
    if (options.lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) chars += '0123456789';
    if (options.symbols) chars += '!@#$%^&*()';

    if (!chars) {
      alert('Select at least on option!');
      return; // ако не е избрана ниту една опција односно chars е празен стринг
    }

    let generated = '';

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generated += chars[randomIndex];
    }

    setPassword(generated);
  };

  // Function to copy password
  const copyPassword = async () => {
    if (!password) return; // Ако вредноста е falsy

    try {
      await navigator.clipboard.writeText(password);
      setCopiedMsg(true);
    } catch {
      alert('Failed to copy.');
    }
  };

  useEffect(() => {
    console.log(password);
  }, [password]);

  return (
    <div className="mt-17 lg:mt-24 lg:min-w-135">
      <h1 className="mb-5 font-bold text-heading text-lg text-center">
        Password Generator
      </h1>

      <div className="flex justify-between items-center bg-surface mb-4.75 p-4 lg:px-7">
        <input
          type="text"
          value={password}
          disabled
          className="w-full font-bold text-text-primary text-3xl"
        />
        <span
          className={
            copiedMsg ? 'mx-4 font-bold text-accent uppercase' : 'hidden'
          }
        >
          Copied
        </span>
        <FaRegCopy
          onClick={copyPassword}
          className="text-accent active:text-text-primary text-2xl cursor-pointer"
        />
      </div>

      <div className="bg-surface p-4 lg:px-7 font-bold">
        <div className="flex justify-between items-center">
          <h2 className="text-text-primary">Character Length</h2>
          <span className="text-accent text-3xl">{length}</span>
        </div>

        {/* Слајдерот за колку број на карактери */}
        <input
          type="range"
          min="1"
          max="20"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="mt-5 mb-9 border-none outline-none ring-0"
        />

        {/* Checkboxes div*/}
        <div className="space-y-2 mb-7 -ml-1 text-text-primary">
          <CustomCheckbox
            label="Include Uppercase Letters"
            checked={options.uppercase} // проп вредност на пр. 'uppercase'
            onChange={() => {
              setOptions((prev) => ({ ...prev, uppercase: !prev.uppercase }));
            }}
          />
          <CustomCheckbox
            label="Include Lowercase Letters"
            checked={options.lowercase}
            onChange={() => {
              setOptions((prev) => ({ ...prev, lowercase: !prev.lowercase }));
            }}
          />
          <CustomCheckbox
            label="Include Numbers"
            checked={options.numbers}
            onChange={() => {
              setOptions((prev) => ({ ...prev, numbers: !prev.numbers }));
            }}
          />
          <CustomCheckbox
            label="Include Symbols"
            checked={options.symbols}
            onChange={() => {
              setOptions((prev) => ({ ...prev, symbols: !prev.symbols }));
            }}
          />
        </div>

        {/* Password strength div */}
        <div className="flex justify-between items-center bg-bg mb-4 lg:mb-7 px-5 py-4">
          <span className="text-text-secondary uppercase">Strength</span>
          <div className="flex items-center">
            <span className="mr-5 text-text-primary uppercase">
              {strengthLabel}
            </span>

            vo 
            <div className="flex items-center gap-2.5">
              {/* од секој елемент од лејбл дивот, враќа нови дивови доколку бојата постои */}
              {strengthBars[strengthLabel].map((color:string, i:number) => ( 
                <div
                  key={i}
                  className={`w-2.5 h-7 border-2 transition-all duration-300 ease-in-out transform ${color ? 'scale-110 -translate-y-1' : 'scale-100 translate-y-0' }`}
                  style={
                    color ? { backgroundColor: color, borderColor: color } : {}
                  }
                ></div>            
              ))}
            </div>
          </div>
        </div>

        <button
          className="flex justify-center items-center gap-5.5 bg-accent hover:bg-surface active:bg-surface mb-4 py-3.5 border border-accent active:border-accent w-full text-surface hover:text-accent active:text-accent text-center transition-colors duration-300 ease-in-out cursor-pointer"
          onClick={generatePassword}
        >
          GENERATE <FaArrowRight />
        </button>
        <p
          className={
            selectedCheckboxesCount === 0
              ? 'text-red-500 text-center'
              : 'hidden'
          }
        >
          Please select at least one set of characters
        </p>
      </div>
    </div>
  );
};

export default App;
