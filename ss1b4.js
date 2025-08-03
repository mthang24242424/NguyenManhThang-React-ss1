const checkParity = (a) => {
  if (typeof a !== 'number') {
    console.log(`${a} is not a number`);
  } else {
    const result = (a % 2 === 0) ? 'even' : 'odd';
    console.log(`${a} is an ${result} number`);
  }
};

checkParity("abc");
checkParity(10);   
checkParity(7);   
