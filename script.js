const exercises = {
    chest: ['ベンチプレス', 'ダンベルフライ', 'プッシュアップ', 'チェストプレス'],
    back: ['デッドリフト', 'プルアップ', 'ベントオーバーロウ', 'ラットプルダウン'],
    arms: ['バーベルカール', 'トライセプスディップ', 'ハンマーカール', 'トライセプスエクステンション'],
    legs: ['スクワット', 'レッグプレス', 'ランジ', 'レッグエクステンション'],
    shoulders: ['ショルダープレス', 'ラテラルレイズ', 'リアデルトフライ', 'アップライトロー'],
    abs: ['クランチ', 'プランク', 'レッグレイズ', 'ロシアンツイスト']
};

document.getElementById('generateBtn').addEventListener('click', function() {
    const selectedPart = document.getElementById('bodyPartSelect').value;
    const resultDiv = document.getElementById('result');
    
    if (!selectedPart) {
        resultDiv.textContent = '部位を選択してください。';
        return;
    }
    
    const exerciseList = exercises[selectedPart];
    const randomExercise = exerciseList[Math.floor(Math.random() * exerciseList.length)];
    
    resultDiv.textContent = `おすすめメニュー: ${randomExercise}`;
});