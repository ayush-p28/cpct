const T={
attempted:['attempted','प्रयास किए'],answered:['Answered','उत्तर दिए'],marked:['Marked','चिह्नित'],
final:['CPCT January 2027 – Final Expected Paper','CPCT जनवरी 2027 – अंतिम संभावित प्रश्नपत्र'],
pick:['Choose a topic and practise','विषय चुनें और अभ्यास करें'],
search:['Search topics','विषय खोजें'],all:['All','सभी'],computer:['Computer','कंप्यूटर'],aptitude:['Aptitude','अभिरुचि'],awareness:['Awareness','सामान्य ज्ञान'],
started:['Started','शुरू किए'],new:['Not started','शुरू नहीं किए'],
start:['Start exam','परीक्षा शुरू करें'],resume:['Resume exam','परीक्षा जारी रखें'],practice:['Practise','अभ्यास करें'],
questions:['questions','प्रश्न'],minutes:['minutes','मिनट'],demo:['Demo placeholders in use. Add questions to the JSON file.','डेमो प्रश्न दिख रहे हैं। JSON फ़ाइल में प्रश्न जोड़ें।'],
short:['Paper is incomplete; demo placeholders fill the gap. Loaded:','प्रश्नपत्र अधूरा है; शेष स्थान डेमो से भरे हैं। उपलब्ध:'],
prev:['Previous','पिछला'],next:['Next','अगला'],mark:['Mark for review','समीक्षा हेतु चिह्नित'],clear:['Clear answer','उत्तर हटाएँ'],
submit:['Submit exam','परीक्षा जमा करें'],confirm:['Press again to submit. Unanswered:','जमा करने हेतु फिर दबाएँ। अनुत्तरित:'],
correct:['Correct','सही'],incorrect:['Incorrect','गलत'],unanswered:['Unanswered','अनुत्तरित'],score:['Score','अंक'],
review:['Answer review','उत्तर समीक्षा'],your:['Your answer','आपका उत्तर'],none:['No questions match these filters.','इन फ़िल्टर से कोई प्रश्न नहीं मिला।'],
last:['Last result','पिछला परिणाम'],home:['Home','मुख्य पृष्ठ'],reset:['Reset progress','प्रगति मिटाएँ'],light:['Light','लाइट'],dark:['Dark','डार्क'],
Easy:['Easy','आसान'],Medium:['Medium','मध्यम'],Hard:['Hard','कठिन'],'Previous Year':['Previous Year','पिछले वर्ष'],Practice:['Practice','अभ्यास'],Predicted:['Predicted','संभावित'],
error:['Could not load data. Serve the site over HTTP and check the JSON syntax.','डेटा लोड नहीं हुआ। साइट HTTP पर चलाएँ और JSON जाँचें।']};
export const t=(k,l)=>T[k]?.[l==='hi'?1:0]??k;
