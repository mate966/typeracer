import React from 'react';
import { TypedTextProps } from './types';
import { typedTextStyles } from './styles';

const TypedText: React.FC<TypedTextProps> = ({ userInput, sentence, className = '' }) => {
    const renderTypedText = () => {
        if (!userInput) return null;

        return userInput.split('').map((char, index) => {
            const isCorrect = index < sentence.length && char === sentence[index];
            const isIncomplete = index >= sentence.length;

            let charClass: keyof typeof typedTextStyles.char = 'default';
            if (isCorrect) {
                charClass = 'correct';
            } else if (!isIncomplete) {
                charClass = 'incorrect';
            }

            return (
                <span key={index} className={charClass}>
                    {char}
                </span>
            );
        });
    };

    return (
        <div className={[typedTextStyles.container, className].join(' ')}>{renderTypedText()}</div>
    );
};

export default TypedText;
