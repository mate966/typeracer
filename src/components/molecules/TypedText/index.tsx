import React from 'react';
import { TypedTextProps } from './types';
import { typedTextStyles } from './styles';

const TypedText: React.FC<TypedTextProps> = ({ userInput, sentence, className = '' }) => {
    const renderTypedText = () => {
        if (!userInput) return null;

        return userInput.split('').map((char, index) => {
            const isCorrect = index < sentence.length && char === sentence[index];
            const isIncomplete = index >= sentence.length;

            let charClass: string = typedTextStyles.default;
            if (isCorrect) {
                charClass = typedTextStyles.correct;
            } else if (!isIncomplete) {
                charClass = typedTextStyles.incorrect;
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
