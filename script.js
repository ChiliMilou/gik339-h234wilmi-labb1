console.log(milou);
/*console.log(fet);*/
/*console.log(kanin);*/
{
  var milou = "Milou";
  const fet = "Fet";
  let kanin = "Kanin";
  console.log(fet);
  console.log(kanin);
}
/*console.log(fet);*/
/*console.log(kanin);*/

console.log(milou);
/*console.log(name);*/
/*Uppgift 2, 1. var kallar på variabeln oberoende på vart console.log() står,
men om man kallar på variabeln innan den 'finns' så får man tillbaka undefined, 
let kan bara skriva ut variabeln om den finns inom samma block, {}, annars hittar inte console.log() den,
 const fungerar lika som let förutom att det är en variabel man inte kan ändra '*/
/*Uppgift 2, 2. var kan tillkallas böde före och efter blocket då dess scope är global vilket betyder
 att den kan tillkallas var som helst inom script.js, let kan inte tillkallas innan eller efter blocket
 eftersom dess scope bara är inom blocket den är i, const har samma scope som let och kan därför inte
 heller tillkallas innan eller efter blocket. Försöker jag att kalla på let eller const efter blocket
 så får jag ett felmeddelande så därför tog jag bort det från koden */

let name = "Tjabo";
console.log(name);
name = "Bengan";

"3" == 3;
console.log("3" == 3);
"3" === 3;
console.log("3" === 3);
NaN === NaN;
console.log(NaN == NaN);
null == undefined;
console.log(null == undefined);
null === undefined;
console.log(null === undefined);

{
  let test = undefined ? "truthy" : "falsy";
  console.log(test);
  console.log(name);
}

/*Uppgift 3, 1. "3" == 3 är true eftersom att ==(equality) konverterar operatörer som är lika, exempelvis textsträngen "3" och siffran 3
"3" === 3 är false eftersom att ===(strict equality) kollar exakt på vad det är för variabler och konverterar dem inte
NaN === NaN är false för att ECMA-262 säger att NaN aldrig kan vara lika varandra och javascript har ECMA-262 som standard
null == undefined är true för att det i ECMA-262 står "If x is null and y is undefined, return true." och samma sak tvärtom
men också eftersom att vi använder ==, de är båda saker som ska betyda 'ingenting' så de är lika nog för att konverteras av ==(equality)
null === undefined är false för att vi använder oss av ===(strict equality) och de är inte exakt samma sak
*/
/*Uppgift 3, 2. Om ett uttryck står för sig självt i en ternary operator eller if sats så kommer det bli fel, du behöv er fler uttryck
för att skriva klart ternary operators och if satser. Både ternary operators och if satser kollar om uttrycket du skrivit är sant eller falskt.
 */
/* Uppgift 3, 3. NaN representerar ett nummervärde som inte är ett nummer enligt IEEE 754
undefined är ett värde som används när en variabel inte har fått ett värde tilldelat till sig
null är ett värde som representerar en medveten avsaknad av ett värde
 */

const greet = function (name) {
  return "Hej " + name;
};
console.log(greet("Milou"));
console.log(name);
name = "Fiffi";
console.log(greet("Tjabo"));
console.log(greet("Bananders"));
console.log(name);
console.log(greet("Glpzsrs1435%¤()B: %(/¤(GGGGGDWA2"));

/*Uppgift 4, 1. 
Funktionsdeklaration
man skriver en funktionsdeklaration genomatt skriva ordet function följt av namn på funktionen sedan paranteser med parametrar i och sist
måsvingar med funktionens innehåll, tex function x(y){}
Funktionsuttryck
man skriver ett funktionsuttryck genom att skriva en variabel med funktionen som värde, tex const x = function() {}
Arrowfunktioner
i arrowfunktioner består värdet av paranteser i vilken man lägger in parametrar följt av en pil, tex const x = () -> {} 
Jag valde ett funktionsuttryck eftersom det var det jag förstod lättast och eftersom att funktionen är så långt ner
i koden så kan jag använda mig av vilken av de tre olika jag vill och den fungerar.
 */
/*Uppgift 4, 2.En funktionsdeklaration är hoisted, den kan användas innan funktionen har skapats,
en arrowfunktion är inte hoisted så den kan inte användas förrän den är uppdefinierad i koden
ett funktionsuttryck är inte heller hoisted så den kan inte heller användas förrän man skrivt in den i koden
vill man kunna kalla på en funktion innan den skapats lär man göra den som en funktionsdeklaration, och om det kvittar
när man vill kunna kalla på den kan den vara antingen en arrowfunktion eller ett funktionsuttryck. Arrowfunktioner är kortare
så om man bryr sig om hur stor koden man jobbar med är kan det vara bättre att försöka få in sådana.
 */
/*Uppgift 4, 3.
Jag lägger till variabeln name och ger den värdet Tjabo, den har inget att göra med min funktion och påverkar därför inte den
om jag ändrar vad name variabeln är så ändras utskriften till det jag deklarerat om variabeln till
ändrar jag parametern name så får jag bara en annan utskrift då name i funktionen bara skriver ut det man lägger som argument i funktionen
 */
/*Uppgift 4, 4. En parameter är en variabel deklarerad tillsammans med en funktion och de används för att referera mot argumenten som läggs in i funktionen
en variabel är en behållare där man sparar data
ett argument är värdet som man ger till en funktion
 */
