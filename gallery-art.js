/* Original gallery illustrations, drawn as engraved plates. */
(function(){
'use strict';
const line=(d,w=1.6,c='currentColor')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const seal=(x,y,r)=>'<g transform="translate('+x+' '+y+')"><circle r="'+r+'" fill="#9b6240" stroke="#e1ba77" stroke-width="2"/><circle r="'+(r-4)+'" fill="none" stroke="#e1ba77"/><path d="M0 -8 2 -2 8 0 2 2 0 8 -2 2 -8 0 -2 -2Z" fill="#f1ce8e"/></g>';
const objects=[
 // Patent parchment
 '<path d="M60 35Q65 27 80 31H160Q173 31 174 43V127Q174 141 158 141H70Q58 140 58 129Z" fill="#ead4a5" stroke="#a77a43" stroke-width="2"/><path d="M61 35Q53 35 53 44Q53 51 62 51H151Q144 43 151 35Z" fill="#c79d63" stroke="#936637"/><path d="M70 128Q62 131 65 139Q68 146 79 143H158Q151 136 158 129Z" fill="#d1a875" stroke="#936637"/>'+line('M78 61H143M78 70H139M78 79H137M78 88H125M78 97H119',2,'#a17a50')+seal(141,112,13),
 // Research volume and quill
 '<path d="M26 63Q67 51 111 67Q150 50 198 61L195 132Q154 127 112 144Q68 127 29 132Z" fill="#775034" stroke="#d1a86b" stroke-width="2"/><path d="M31 58Q73 48 111 65V136Q74 119 34 125Z M113 65Q152 48 193 56L190 125Q152 121 113 136Z" fill="#ead5aa" stroke="#a47a49" stroke-width="1.5"/>'+line('M111 66V136M43 69Q73 65 100 78M43 77Q73 73 100 86M43 86Q73 82 100 95M43 95Q73 91 100 104M124 78Q151 65 181 66M124 86Q151 73 181 74M124 95Q151 82 181 83M124 104Q151 91 181 92',1.6,'#9c7952')+'<path d="M141 110Q154 57 193 27Q181 70 149 96Z" fill="#b08a58" stroke="#68472f" stroke-width="1.5"/>'+line('M136 119Q159 72 190 31M153 87L155 71M164 72L167 55M174 58L177 43',1.5,'#6b482e'),
 // Engraved computing tablet
 '<path d="M38 39 187 39 194 49 194 128 184 140 39 140 29 130 29 50Z" fill="#b58b5b" stroke="#6c4932" stroke-width="2"/><path d="M35 45H187V129H35Z" fill="#e1c593" stroke="#966940" stroke-width="2"/><path d="M43 53H179V120H43Z" fill="#475f59" stroke="#a47d4a" stroke-width="2"/>'+line('M62 73 79 87 62 101M93 102H127M139 74H165M139 82H159M139 90H164',3,'#e0c88c'),
 // Trophy
 '<path d="M76 41H150L146 83Q141 105 113 110Q85 105 80 83Z" fill="#c6964c" stroke="#8a5e33" stroke-width="2"/><path d="M78 49H57Q57 80 84 91M149 49H169Q169 80 142 91" fill="none" stroke="#bd8e45" stroke-width="7"/><path d="M106 106H120L118 125 144 132 148 141H78L83 132 109 125Z" fill="#bb8b45" stroke="#865c31" stroke-width="2"/><path d="M88 49Q88 86 108 96" fill="none" stroke="#f1d594" stroke-width="4" stroke-linecap="round"/><path d="M113 57 117 67 128 68 120 75 122 86 113 80 104 86 106 75 98 68 109 67Z" fill="#f1d18a"/>'
];
function artifact(i){
 return '<svg viewBox="0 0 230 170" aria-hidden="true"><ellipse cx="115" cy="148" rx="78" ry="9" fill="#382a22" opacity=".25"/><g color="#936b42">'+objects[i]+'</g></svg>';
}
const plates=[
 // Complaint dossiers, seal and lens
 '<g transform="translate(116 39) rotate(-7 75 75)"><path d="M0 8Q8 0 18 0H145V151H10Q0 149 0 139Z" fill="#e8d2a7" stroke="currentColor" stroke-width="2"/><path d="M0 10H15V140H0Z" fill="#c4a777"/>'+line('M28 25H127M28 37H112M28 53H128M28 64H119M28 75H127M28 86H111M28 97H120',1.7)+'</g><g transform="translate(318 122) rotate(-32)"><circle r="35" fill="#d8bc8b" stroke="currentColor" stroke-width="5"/><circle r="27" fill="#b8c2ad" fill-opacity=".5" stroke="currentColor" stroke-width="1.5"/><path d="M-5 34H5L8 76H-8Z" fill="#987345" stroke="currentColor" stroke-width="2"/>'+line('M-18 -9Q-10 -22 4 -23',2)+'</g>',
 // Ledger and linked accounts
 '<path d="M122 62Q164 46 220 68Q267 49 313 61V172Q270 165 220 189Q167 168 122 175Z" fill="#c9ae7f" stroke="currentColor" stroke-width="2"/><path d="M127 56Q171 45 219 66V181Q173 160 127 167Z M222 66Q267 46 309 55V165Q266 163 222 181Z" fill="#ead6ad" stroke="currentColor" stroke-width="1.7"/>'+line('M219 66V181M138 77Q171 70 205 85M138 89Q171 82 205 97M138 101Q171 94 205 109M138 113Q171 106 205 121M235 82Q268 69 298 70M235 95Q268 82 298 83M235 108Q268 95 298 96M235 121Q268 108 298 109',1.5)+'<g fill="#b49a68" stroke="currentColor" stroke-width="1.5"><circle cx="347" cy="84" r="15"/><circle cx="375" cy="124" r="15"/><circle cx="343" cy="163" r="15"/></g>'+line('M310 90 332 84M361 94 370 109M369 137 353 152M311 152 330 161',2),
 // Rising chart and compass
 '<path d="M116 46H329V181H116Z" fill="#e8d2a7" stroke="currentColor" stroke-width="2"/><path d="M124 54H321V173H124Z" fill="none" stroke="currentColor"/><g opacity=".45">'+line('M138 80H309M138 101H309M138 122H309M138 143H309M161 63V164M194 63V164M227 63V164M260 63V164M293 63V164',1)+'</g>'+line('M139 151 165 138 184 142 205 120 224 125 247 101 266 108 293 79 307 75',3)+'<g transform="translate(356 133)"><circle r="32" fill="#c6a56b" stroke="currentColor" stroke-width="2"/><circle r="25" fill="#ebd6a6" stroke="currentColor"/><path d="M0-22 5-5 20 0 5 5 0 22 -5 5 -20 0 -5-5Z" fill="currentColor"/></g>',
 // Transaction ledger and magnifier
 '<path d="M122 48H289L307 65V184H122Z" fill="#e5cda1" stroke="currentColor" stroke-width="2"/><path d="M289 48V66H307" fill="none" stroke="currentColor" stroke-width="2"/>'+line('M136 72H272M136 84H285M136 96H285M136 108H285M136 120H285M136 132H285M136 144H285M136 156H285M136 168H285M177 72V168M224 72V168',1.4)+'<g transform="translate(319 118) rotate(-32)"><circle r="35" fill="#afbfab" fill-opacity=".65" stroke="currentColor" stroke-width="5"/><circle r="28" fill="none" stroke="currentColor"/><path d="M-5 35H5L8 77H-8Z" fill="#9d7849" stroke="currentColor" stroke-width="2"/>'+line('M-20 3H-11L-5-10 3 15 10 0H20',2.5)+'</g>'
];
const inks=['#713d3d','#305d56','#3c5269','#694458'];
function poster(i){
 const ink=inks[i];
 return '<svg viewBox="0 0 520 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="hatch'+i+'" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V5" stroke="'+ink+'" stroke-width=".8" opacity=".22"/></pattern><radialGradient id="paper'+i+'"><stop stop-color="#f2e2bd"/><stop offset="1" stop-color="#d4b47f"/></radialGradient></defs><rect width="520" height="250" fill="url(#paper'+i+')"/><rect width="520" height="250" fill="url(#hatch'+i+')"/><g color="'+ink+'"><rect x="10" y="10" width="500" height="230" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="16" y="16" width="488" height="218" fill="none" stroke="currentColor" stroke-width=".8"/>'+[25,495].map(x=>[25,225].map(y=>'<path d="M'+(x-5)+' '+y+'l5-5 5 5-5 5Z" fill="currentColor"/>').join('')).join('')+'<g opacity=".16" fill="none" stroke="currentColor"><circle cx="260" cy="118" r="88"/><circle cx="260" cy="118" r="78"/><path d="M50 118H470M260 28V204"/></g><g transform="translate(-4 0)">'+plates[i]+'</g><text x="32" y="224" fill="currentColor" font-family="Georgia,serif" font-size="11" letter-spacing="2">PLATE '+['I','II','III','IV'][i]+'</text><path d="M423 224H480" stroke="currentColor" stroke-width="1"/></g></svg>';
}
window.GalleryArt={artifact,poster};
})();
