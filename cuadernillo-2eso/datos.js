// Generado por publicar_alumnado.py a partir de los datos del cuadernillo: no editar.
const CUADERNILLO = {
 "temas": [
  {
   "id": "sumar-fracciones",
   "parte": "Números",
   "titulo": "Sumar y restar fracciones",
   "recuerda": [
    "Con distinto denominador, primero se busca un denominador común.",
    "$1/2 + 1/3 = 3/6 + 2/6 = 5/6$"
   ],
   "teoria": [
    {
     "idea": "Si las dos fracciones tienen el *mismo denominador*, los trozos son del mismo tamaño y basta con contarlos. El denominador no cambia.",
     "ejemplos": [
      {
       "enunciado": "$2/7 + 3/7$",
       "pasos": [
        "Son séptimos las dos: $2$ séptimos y $3$ séptimos son $5$ séptimos.",
        "$2/7 + 3/7 = 5/7$"
       ],
       "ver": {
        "pagina": "fracciones.html",
        "modo": null,
        "datos": {
         "a": 2,
         "b": 7,
         "op": "+",
         "c": 3,
         "d": 7
        }
       }
      },
      {
       "enunciado": "$7/9 - 4/9$",
       "pasos": [
        "Tengo $7$ novenos y quito $4$: me quedan $3$ novenos.",
        "$7/9 - 4/9 = 3/9$",
        "Se puede simplificar dividiendo arriba y abajo entre $3$: $3/9 = 1/3$."
       ],
       "ver": {
        "pagina": "fracciones.html",
        "modo": null,
        "datos": {
         "a": 7,
         "b": 9,
         "op": "-",
         "c": 4,
         "d": 9
        }
       }
      }
     ]
    },
    {
     "idea": "Si los denominadores son *distintos*, los trozos no son del mismo tamaño y no se pueden contar juntos. Primero se cambian las dos fracciones por otras iguales con el mismo denominador: un número que sea múltiplo de los dos.",
     "ejemplos": [
      {
       "enunciado": "$1/2 + 1/3$",
       "pasos": [
        "Múltiplos de $2$: $2, 4, 6, 8$… Múltiplos de $3$: $3, 6, 9$… El primero que está en las dos listas es $6$.",
        "$1/2 = 3/6$ (multiplico arriba y abajo por $3$) y $1/3 = 2/6$ (multiplico por $2$).",
        "$3/6 + 2/6 = 5/6$"
       ],
       "ver": {
        "pagina": "fracciones.html",
        "modo": null,
        "datos": {
         "a": 1,
         "b": 2,
         "op": "+",
         "c": 1,
         "d": 3
        }
       }
      },
      {
       "enunciado": "$3/4 - 1/6$",
       "pasos": [
        "Múltiplos de $4$: $4, 8, 12$… Múltiplos de $6$: $6, 12$… El común es $12$.",
        "$3/4 = 9/12$ y $1/6 = 2/12$.",
        "$9/12 - 2/12 = 7/12$"
       ],
       "ver": {
        "pagina": "fracciones.html",
        "modo": null,
        "datos": {
         "a": 3,
         "b": 4,
         "op": "-",
         "c": 1,
         "d": 6
        }
       }
      }
     ]
    },
    {
     "idea": "Un número entero también se puede escribir como fracción: $1 = 8/8$, $2 = 8/4$… Así se puede sumar o restar con otra fracción.",
     "ejemplos": [
      {
       "enunciado": "$1 - 3/8$",
       "pasos": [
        "La unidad entera son $8$ octavos: $1 = 8/8$.",
        "$8/8 - 3/8 = 5/8$"
       ]
      },
      {
       "enunciado": "$2 + 1/4$",
       "pasos": [
        "Cada unidad son $4$ cuartos, así que $2 = 8/4$.",
        "$8/4 + 1/4 = 9/4$"
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Calcula y simplifica cuando se pueda.",
     "apartados": [
      {
       "pide": "Con el mismo denominador:",
       "items": [
        {
         "q": "$3/8 + 2/8$",
         "solucion": "$5/8$",
         "pasos": [
          "Octavos con octavos: $3 + 2 = 5$ octavos."
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 3,
           "b": 8,
           "op": "+",
           "c": 2,
           "d": 8
          }
         }
        },
        {
         "q": "$9/10 - 3/10$",
         "solucion": "$6/10 = 3/5$",
         "pasos": [
          "$9 - 3 = 6$ décimos: $6/10$.",
          "Simplifico entre $2$: $3/5$."
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 9,
           "b": 10,
           "op": "-",
           "c": 3,
           "d": 10
          }
         }
        },
        {
         "q": "$4/11 + 5/11$",
         "solucion": "$9/11$",
         "pasos": [
          "$4 + 5 = 9$ onceavos."
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 4,
           "b": 11,
           "op": "+",
           "c": 5,
           "d": 11
          }
         }
        }
       ]
      },
      {
       "pide": "Con distinto denominador:",
       "items": [
        {
         "q": "$1/4 + 2/3$",
         "solucion": "$11/12$",
         "pasos": [
          "Denominador común: $12$.",
          "$1/4 = 3/12$ y $2/3 = 8/12$.",
          "$3/12 + 8/12 = 11/12$"
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 1,
           "b": 4,
           "op": "+",
           "c": 2,
           "d": 3
          }
         }
        },
        {
         "q": "$5/6 - 1/4$",
         "solucion": "$7/12$",
         "pasos": [
          "Denominador común: $12$.",
          "$5/6 = 10/12$ y $1/4 = 3/12$.",
          "$10/12 - 3/12 = 7/12$"
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 5,
           "b": 6,
           "op": "-",
           "c": 1,
           "d": 4
          }
         }
        },
        {
         "q": "$2/5 + 3/10$",
         "solucion": "$7/10$",
         "pasos": [
          "$10$ ya es múltiplo de $5$: denominador común $10$.",
          "$2/5 = 4/10$",
          "$4/10 + 3/10 = 7/10$"
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 2,
           "b": 5,
           "op": "+",
           "c": 3,
           "d": 10
          }
         }
        }
       ]
      },
      {
       "pide": "Con un número entero:",
       "items": [
        {
         "q": "$1 - 2/5$",
         "solucion": "$3/5$",
         "pasos": [
          "$1 = 5/5$",
          "$5/5 - 2/5 = 3/5$"
         ],
         "ver": {
          "pagina": "fracciones.html",
          "modo": null,
          "datos": {
           "a": 1,
           "b": 1,
           "op": "-",
           "c": 2,
           "d": 5
          }
         }
        },
        {
         "q": "$3 + 1/2$",
         "solucion": "$7/2$",
         "pasos": [
          "$3 = 6/2$",
          "$6/2 + 1/2 = 7/2$"
         ]
        },
        {
         "q": "$2 - 3/4$",
         "solucion": "$5/4$",
         "pasos": [
          "$2 = 8/4$",
          "$8/4 - 3/4 = 5/4$"
         ]
        }
       ]
      }
     ]
    },
    {
     "enunciado": "De una pizza, Ana se come $1/4$ y Luis, $3/8$.",
     "apartados": [
      {
       "pide": "¿Qué fracción de la pizza se comen entre los dos?",
       "solucion": "$5/8$ de la pizza.",
       "pasos": [
        "Hay que sumar: $1/4 + 3/8$.",
        "Denominador común $8$: $1/4 = 2/8$.",
        "$2/8 + 3/8 = 5/8$"
       ],
       "ver": {
        "pagina": "fracciones.html",
        "modo": null,
        "datos": {
         "a": 1,
         "b": 4,
         "op": "+",
         "c": 3,
         "d": 8
        }
       }
      },
      {
       "pide": "¿Qué fracción de la pizza queda?",
       "solucion": "$3/8$ de la pizza.",
       "pasos": [
        "La pizza entera es $1 = 8/8$.",
        "$8/8 - 5/8 = 3/8$"
       ],
       "ver": {
        "pagina": "fracciones.html",
        "modo": null,
        "datos": {
         "a": 1,
         "b": 1,
         "op": "-",
         "c": 5,
         "d": 8
        }
       }
      },
      {
       "pide": "Marta dice que entre los dos se comen $4/12$, porque $1 + 3 = 4$ y $4 + 8 = 12$. Explica por qué no puede ser.",
       "solucion": "Los numeradores y los denominadores no se suman por separado.",
       "pasos": [
        "Al sumar fracciones se cuentan trozos del *mismo tamaño*; el denominador dice el tamaño del trozo y no se suma.",
        "Además, $4/12 = 1/3$, que es menos de lo que se come solo Luis ($3/8$): ¡imposible que entre los dos coman menos que uno de ellos!"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "fraccion-cantidad",
   "parte": "Números",
   "titulo": "Fracción de una cantidad",
   "recuerda": [
    "$3/5$ de $40$: divido entre $5$ y multiplico por $3$.",
    "$40 : 5 = 8$ y $3 dot 8 = 24$"
   ],
   "teoria": [
    {
     "idea": "Para calcular una fracción de una cantidad, el *denominador* dice en cuántas partes iguales se divide la cantidad y el *numerador*, cuántas de esas partes se cogen.",
     "ejemplos": [
      {
       "enunciado": "$3/5$ de $40$",
       "pasos": [
        "Divido $40$ en $5$ partes iguales: $40 : 5 = 8$.",
        "Cojo $3$ partes: $3 dot 8 = 24$."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "cantidad",
        "datos": {
         "a": 3,
         "b": 5,
         "total": 40
        }
       }
      },
      {
       "enunciado": "$2/3$ de $27$~€",
       "pasos": [
        "$27 : 3 = 9$~€ cada parte.",
        "Dos partes: $2 dot 9 = 18$~€."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "cantidad",
        "datos": {
         "a": 2,
         "b": 3,
         "total": 27
        }
       }
      }
     ]
    },
    {
     "idea": "Si se gasta una fracción, lo que queda es lo que falta hasta la unidad: si gasto $1/4$, me quedan $3/4$.",
     "ejemplos": [
      {
       "enunciado": "Tengo $36$~€ y gasto $1/4$. ¿Cuánto me queda?",
       "pasos": [
        "Me queda $1 - 1/4 = 3/4$ del dinero.",
        "$36 : 4 = 9$; $3 dot 9 = 27$~€.",
        "Otra forma: gasto $9$~€ y me quedan $36 - 9 = 27$~€."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "cantidad",
        "datos": {
         "a": 3,
         "b": 4,
         "total": 36
        }
       }
      }
     ]
    },
    {
     "idea": "«De lo que queda» quiere decir que la segunda fracción no se calcula sobre el total, sino sobre lo que sobra después del primer gasto. Se hace en dos pasos.",
     "ejemplos": [
      {
       "enunciado": "Tengo $60$~€. Gasto $1/3$ en un libro y $1/2$ de lo que me queda en una entrada. ¿Cuánto me queda?",
       "pasos": [
        "Libro: $60 : 3 = 20$~€. Me quedan $60 - 20 = 40$~€.",
        "Entrada: la mitad de lo que queda, $40 : 2 = 20$~€.",
        "Al final me quedan $40 - 20 = 20$~€."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "quedan",
        "datos": {
         "a": 1,
         "b": 3,
         "c": 1,
         "d": 2,
         "total": 60
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Calcula:",
       "items": [
        {
         "q": "$2/3$ de $45$",
         "solucion": "$30$",
         "pasos": [
          "$45 : 3 = 15$",
          "$2 dot 15 = 30$"
         ],
         "ver": {
          "pagina": "barras.html",
          "modo": "cantidad",
          "datos": {
           "a": 2,
           "b": 3,
           "total": 45
          }
         }
        },
        {
         "q": "$3/4$ de $60$",
         "solucion": "$45$",
         "pasos": [
          "$60 : 4 = 15$",
          "$3 dot 15 = 45$"
         ],
         "ver": {
          "pagina": "barras.html",
          "modo": "cantidad",
          "datos": {
           "a": 3,
           "b": 4,
           "total": 60
          }
         }
        },
        {
         "q": "$5/6$ de $120$",
         "solucion": "$100$",
         "pasos": [
          "$120 : 6 = 20$",
          "$5 dot 20 = 100$"
         ],
         "ver": {
          "pagina": "barras.html",
          "modo": "cantidad",
          "datos": {
           "a": 5,
           "b": 6,
           "total": 120
          }
         }
        }
       ]
      },
      {
       "pide": "En una clase de $28$ estudiantes, $3/7$ van al instituto en guagua. ¿Cuántos van en guagua? ¿Cuántos no?",
       "solucion": "$12$ van en guagua y $16$ no.",
       "pasos": [
        "$28 : 7 = 4$; $3 dot 4 = 12$ van en guagua.",
        "No van: $28 - 12 = 16$ (que son los $4/7$ que faltan: $4 dot 4 = 16$)."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "cantidad",
        "datos": {
         "a": 3,
         "b": 7,
         "total": 28
        }
       }
      },
      {
       "pide": "Un depósito de $500$ litros está lleno hasta los $4/5$. ¿Cuántos litros tiene? ¿Cuántos faltan para llenarlo?",
       "solucion": "Tiene $400$ litros y faltan $100$.",
       "pasos": [
        "$500 : 5 = 100$; $4 dot 100 = 400$ litros.",
        "Faltan $500 - 400 = 100$ litros: es $1/5$ del depósito."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "cantidad",
        "datos": {
         "a": 4,
         "b": 5,
         "total": 500
        }
       }
      }
     ]
    },
    {
     "enunciado": "Raquel tiene $80$~€ ahorrados. Se gasta $1/4$ en unas zapatillas y después $2/3$ de lo que le queda en ropa.",
     "apartados": [
      {
       "pide": "¿Cuánto cuestan las zapatillas? ¿Cuánto dinero le queda después?",
       "solucion": "Las zapatillas cuestan $20$~€ y le quedan $60$~€.",
       "pasos": [
        "$80 : 4 = 20$~€ las zapatillas.",
        "Le quedan $80 - 20 = 60$~€."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "cantidad",
        "datos": {
         "a": 1,
         "b": 4,
         "total": 80
        }
       }
      },
      {
       "pide": "¿Cuánto gasta en ropa? ¿Cuánto le queda al final?",
       "solucion": "Gasta $40$~€ en ropa y le quedan $20$~€.",
       "pasos": [
        "La ropa es $2/3$ de lo que le queda, de $60$: $60 : 3 = 20$; $2 dot 20 = 40$~€.",
        "Al final: $60 - 40 = 20$~€."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "quedan",
        "datos": {
         "a": 1,
         "b": 4,
         "c": 2,
         "d": 3,
         "total": 80
        }
       }
      },
      {
       "pide": "Su hermano dice: «$1/4 + 2/3 = 11/12$, así que ha gastado $11/12$ de $80$». ¿Por qué se equivoca?",
       "solucion": "Porque los $2/3$ no son de $80$, sino de lo que le quedaba.",
       "pasos": [
        "Los $2/3$ se calculan sobre $60$, no sobre $80$, así que no se pueden sumar a $1/4$ sin más.",
        "En total ha gastado $20 + 40 = 60$~€, que son $3/4$ de $80$, no $11/12$."
       ],
       "ver": {
        "pagina": "barras.html",
        "modo": "quedan",
        "datos": {
         "a": 1,
         "b": 4,
         "c": 2,
         "d": 3,
         "total": 80
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "multiplicar-fracciones",
   "parte": "Números",
   "titulo": "Multiplicar y dividir fracciones",
   "recuerda": [
    "Multiplicar, en línea: $2/3 dot 4/5 = 8/15$",
    "Dividir, en cruz: $3/5 : 2/7 = 21/10$"
   ],
   "teoria": [
    {
     "idea": "Para *multiplicar* fracciones se multiplica numerador por numerador y denominador por denominador.",
     "ejemplos": [
      {
       "enunciado": "$2/3 dot 4/5$",
       "pasos": [
        "Arriba: $2 dot 4 = 8$. Abajo: $3 dot 5 = 15$.",
        "$2/3 dot 4/5 = 8/15$"
       ]
      },
      {
       "enunciado": "$4 dot 2/9$",
       "pasos": [
        "Un entero es una fracción con denominador $1$: $4 = 4/1$.",
        "$4/1 dot 2/9 = 8/9$"
       ]
      }
     ]
    },
    {
     "idea": "«La mitad de», «un tercio de»… también es multiplicar: $1/2$ de $3/4$ es $1/2 dot 3/4$.",
     "ejemplos": [
      {
       "enunciado": "$1/2$ de $3/4$",
       "pasos": [
        "$1/2 dot 3/4 = 3/8$",
        "En el dibujo: de los $3$ cuartos se coge la mitad, y salen $3$ trozos de $1/8$."
       ],
       "ver": {
        "pagina": "producto.html",
        "modo": "deUna",
        "datos": {
         "a": 1,
         "b": 2,
         "c": 3,
         "d": 4
        }
       }
      }
     ]
    },
    {
     "idea": "Antes de multiplicar conviene *simplificar*: si un número de arriba y uno de abajo se pueden dividir entre lo mismo, se dividen los dos y las cuentas salen más pequeñas.",
     "ejemplos": [
      {
       "enunciado": "$3/4 dot 2/3$",
       "pasos": [
        "Sin simplificar: $6/12$, que simplificado es $1/2$.",
        "Simplificando antes: el $3$ de arriba con el $3$ de abajo, y el $2$ de arriba con el $4$ de abajo: queda $1/2$."
       ]
      }
     ]
    },
    {
     "idea": "Para *dividir* fracciones se multiplica en cruz: el numerador de la primera por el denominador de la segunda va arriba, y el denominador de la primera por el numerador de la segunda va abajo.",
     "ejemplos": [
      {
       "enunciado": "$3/5 : 2/7$",
       "pasos": [
        "Arriba: $3 dot 7 = 21$. Abajo: $5 dot 2 = 10$.",
        "$3/5 : 2/7 = 21/10$"
       ]
      }
     ]
    },
    {
     "idea": "Dividir también es contar *cuántas veces cabe* una cantidad en otra.",
     "ejemplos": [
      {
       "enunciado": "¿Cuántos vasos de $1/4$ de litro se llenan con $3$ litros?",
       "pasos": [
        "En cada litro caben $4$ vasos de un cuarto; en $3$ litros, $12$.",
        "Con la división: $3 : 1/4 = 3/1 : 1/4 = 12/1 = 12$ vasos."
       ],
       "ver": {
        "pagina": "producto.html",
        "modo": "caben",
        "datos": {
         "a": 3,
         "b": 1,
         "c": 1,
         "d": 4
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Calcula y simplifica el resultado.",
     "apartados": [
      {
       "pide": "Multiplica:",
       "items": [
        {
         "q": "$2/5 dot 3/7$",
         "solucion": "$6/35$",
         "pasos": [
          "$2 dot 3 = 6$ y $5 dot 7 = 35$."
         ],
         "ver": {
          "pagina": "producto.html",
          "modo": "deUna",
          "datos": {
           "a": 2,
           "b": 5,
           "c": 3,
           "d": 7
          }
         }
        },
        {
         "q": "$4 dot 2/9$",
         "solucion": "$8/9$",
         "pasos": [
          "$4 = 4/1$; $4/1 dot 2/9 = 8/9$."
         ]
        },
        {
         "q": "$5/6 dot 3/10$",
         "solucion": "$1/4$",
         "pasos": [
          "$5 dot 3 = 15$ y $6 dot 10 = 60$: $15/60$.",
          "Simplifico entre $15$: $1/4$."
         ],
         "ver": {
          "pagina": "producto.html",
          "modo": "deUna",
          "datos": {
           "a": 5,
           "b": 6,
           "c": 3,
           "d": 10
          }
         }
        }
       ]
      },
      {
       "pide": "Divide:",
       "items": [
        {
         "q": "$4/5 : 2/3$",
         "solucion": "$6/5$",
         "pasos": [
          "En cruz: arriba $4 dot 3 = 12$, abajo $5 dot 2 = 10$: $12/10$.",
          "Simplifico entre $2$: $6/5$."
         ],
         "ver": {
          "pagina": "producto.html",
          "modo": "caben",
          "datos": {
           "a": 4,
           "b": 5,
           "c": 2,
           "d": 3
          }
         }
        },
        {
         "q": "$6 : 2/3$",
         "solucion": "$9$",
         "pasos": [
          "$6 = 6/1$. En cruz: $(6 dot 3)/(1 dot 2) = 18/2 = 9$.",
          "Es decir: $2/3$ cabe $9$ veces en $6$."
         ],
         "ver": {
          "pagina": "producto.html",
          "modo": "caben",
          "datos": {
           "a": 6,
           "b": 1,
           "c": 2,
           "d": 3
          }
         }
        },
        {
         "q": "$7/8 : 7/4$",
         "solucion": "$1/2$",
         "pasos": [
          "En cruz: $(7 dot 4)/(8 dot 7) = 28/56$.",
          "Simplifico entre $28$: $1/2$."
         ],
         "ver": {
          "pagina": "producto.html",
          "modo": "caben",
          "datos": {
           "a": 7,
           "b": 8,
           "c": 7,
           "d": 4
          }
         }
        }
       ]
      },
      {
       "pide": "¿Cuántas botellas de $3/4$ de litro se llenan con $6$ litros de zumo?",
       "solucion": "$8$ botellas.",
       "pasos": [
        "Hay que ver cuántas veces cabe $3/4$ en $6$: $6 : 3/4$.",
        "$6/1 : 3/4 = (6 dot 4)/(1 dot 3) = 24/3 = 8$"
       ],
       "ver": {
        "pagina": "producto.html",
        "modo": "caben",
        "datos": {
         "a": 6,
         "b": 1,
         "c": 3,
         "d": 4
        }
       }
      },
      {
       "pide": "Una tarta está partida en $5$ trozos iguales y quedan $3$. Te comes $2/3$ de lo que queda. ¿Qué fracción de la tarta entera te has comido?",
       "solucion": "$2/5$ de la tarta.",
       "pasos": [
        "Quedan $3/5$ de la tarta, y te comes $2/3$ de eso: $2/3 dot 3/5$.",
        "$2/3 dot 3/5 = 6/15 = 2/5$"
       ],
       "ver": {
        "pagina": "producto.html",
        "modo": "deUna",
        "datos": {
         "a": 2,
         "b": 3,
         "c": 3,
         "d": 5
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "jerarquia",
   "parte": "Números",
   "titulo": "Operaciones combinadas",
   "recuerda": [
    "Orden: paréntesis, potencias, multiplicaciones y divisiones, sumas y restas.",
    "$8 - 2 dot 3 = 8 - 6 = 2$"
   ],
   "teoria": [
    {
     "idea": "Cuando hay varias operaciones no se hacen de izquierda a derecha sin más. El orden es: primero los *paréntesis*; después las *potencias*; después *multiplicaciones y divisiones*; y al final *sumas y restas*.",
     "ejemplos": [
      {
       "enunciado": "$8 - 2 dot 3$",
       "pasos": [
        "Primero la multiplicación: $2 dot 3 = 6$.",
        "Después la resta: $8 - 6 = 2$."
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "8 - 2 · 3"
        }
       }
      },
      {
       "enunciado": "$(8 - 2) dot 3$",
       "pasos": [
        "Primero el paréntesis: $8 - 2 = 6$.",
        "$6 dot 3 = 18$",
        "¡El paréntesis cambia el resultado!"
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "(8 - 2) · 3"
        }
       }
      },
      {
       "enunciado": "$20 - 2 dot 3^2$",
       "pasos": [
        "Primero la potencia: $3^2 = 9$.",
        "Después la multiplicación: $2 dot 9 = 18$.",
        "Al final la resta: $20 - 18 = 2$."
       ]
      }
     ]
    },
    {
     "idea": "Con números negativos, los signos se multiplican: más por más y menos por menos dan *más*; más por menos da *menos*. Los negativos se escriben entre paréntesis para no liarse.",
     "ejemplos": [
      {
       "enunciado": "$-3 dot (-4)$",
       "pasos": [
        "Menos por menos, más: $-3 dot (-4) = 12$."
       ]
      },
      {
       "enunciado": "$20 : (-5) + 3$",
       "pasos": [
        "Primero la división: $20 : (-5) = -4$.",
        "Después la suma: $-4 + 3 = -1$."
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "20 : (-5) + 3"
        }
       }
      },
      {
       "enunciado": "$-6 + 4 dot (-2)$",
       "pasos": [
        "Primero la multiplicación: $4 dot (-2) = -8$.",
        "$-6 + (-8) = -6 - 8 = -14$"
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "-6 + 4 · (-2)"
        }
       }
      }
     ]
    },
    {
     "idea": "Con fracciones, el orden es el mismo.",
     "ejemplos": [
      {
       "enunciado": "$1/2 + 1/2 dot 2/3$",
       "pasos": [
        "Primero la multiplicación: $1/2 dot 2/3 = 2/6 = 1/3$.",
        "Después la suma: $1/2 + 1/3 = 3/6 + 2/6 = 5/6$."
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "1/2 + 1/2 · 2/3"
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Calcula respetando el orden de las operaciones.",
     "apartados": [
      {
       "pide": "Con números positivos:",
       "items": [
        {
         "q": "$15 - 4 dot 3$",
         "solucion": "$3$",
         "pasos": [
          "$4 dot 3 = 12$",
          "$15 - 12 = 3$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "15 - 4 · 3"
          }
         }
        },
        {
         "q": "$2 dot (7 - 3)$",
         "solucion": "$8$",
         "pasos": [
          "Paréntesis: $7 - 3 = 4$.",
          "$2 dot 4 = 8$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "2 · (7 - 3)"
          }
         }
        },
        {
         "q": "$18 : 3 + 2 dot 5$",
         "solucion": "$16$",
         "pasos": [
          "$18 : 3 = 6$ y $2 dot 5 = 10$.",
          "$6 + 10 = 16$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "18 : 3 + 2 · 5"
          }
         }
        },
        {
         "q": "$3 + 2 dot 4^2$",
         "solucion": "$35$",
         "pasos": [
          "Potencia: $4^2 = 16$.",
          "$2 dot 16 = 32$",
          "$3 + 32 = 35$"
         ]
        }
       ]
      },
      {
       "pide": "Con números negativos:",
       "items": [
        {
         "q": "$7 - 3 dot (-2)$",
         "solucion": "$13$",
         "pasos": [
          "$3 dot (-2) = -6$",
          "$7 - (-6) = 7 + 6 = 13$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "7 - 3 · (-2)"
          }
         }
        },
        {
         "q": "$(-12) : 3 - (-5)$",
         "solucion": "$1$",
         "pasos": [
          "$(-12) : 3 = -4$",
          "$-4 - (-5) = -4 + 5 = 1$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "(-12) : 3 - (-5)"
          }
         }
        },
        {
         "q": "$-10 + 4 dot (-2)$",
         "solucion": "$-18$",
         "pasos": [
          "$4 dot (-2) = -8$",
          "$-10 - 8 = -18$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "-10 + 4 · (-2)"
          }
         }
        }
       ]
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Calcula:",
       "items": [
        {
         "q": "$2/3 - 1/3 dot 1/2$",
         "solucion": "$1/2$",
         "pasos": [
          "Primero la multiplicación: $1/3 dot 1/2 = 1/6$.",
          "$2/3 - 1/6 = 4/6 - 1/6 = 3/6 = 1/2$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "2/3 - 1/3 · 1/2"
          }
         }
        },
        {
         "q": "$(1/4 + 1/2) dot 4/3$",
         "solucion": "$1$",
         "pasos": [
          "Primero el paréntesis: $1/4 + 1/2 = 1/4 + 2/4 = 3/4$.",
          "$3/4 dot 4/3 = 12/12 = 1$"
         ],
         "ver": {
          "pagina": "jerarquia.html",
          "modo": "resolver",
          "datos": {
           "expresion": "(1/4 + 1/2) · 4/3"
          }
         }
        }
       ]
      },
      {
       "pide": "Iván calcula $10 - 2 dot 4$ y le sale $32$. ¿Qué ha hecho mal? ¿Cuál es el resultado correcto?",
       "solucion": "Ha restado antes de multiplicar. El resultado correcto es $2$.",
       "pasos": [
        "Iván ha hecho $10 - 2 = 8$ y después $8 dot 4 = 32$.",
        "Pero la multiplicación va antes que la resta: $2 dot 4 = 8$ y $10 - 8 = 2$."
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "10 - 2 · 4"
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "potencias",
   "parte": "Números",
   "titulo": "Potencias y notación científica",
   "recuerda": [
    "Al multiplicar potencias de la misma base, los exponentes se suman: $5^3 dot 5^4 = 5^7$",
    "Notación científica: 45~000~000 $= 4,5 dot 10^7$"
   ],
   "teoria": [
    {
     "idea": "Una *potencia* es una multiplicación repetida: la base se multiplica por sí misma tantas veces como dice el exponente.",
     "ejemplos": [
      {
       "enunciado": "$2^5$",
       "pasos": [
        "$2^5 = 2 dot 2 dot 2 dot 2 dot 2 = 32$",
        "Cuidado: no es $2 dot 5$."
       ]
      },
      {
       "enunciado": "$(-3)^2$ y $(-2)^3$",
       "pasos": [
        "$(-3)^2 = (-3) dot (-3) = 9$: positivo.",
        "$(-2)^3 = (-2) dot (-2) dot (-2) = -8$: negativo.",
        "Con exponente par sale positivo; con exponente impar, negativo."
       ]
      }
     ]
    },
    {
     "idea": "Potencias de la *misma base*: al multiplicar, los exponentes se *suman*; al dividir, se *restan*.",
     "ejemplos": [
      {
       "enunciado": "$5^3 dot 5^4$",
       "pasos": [
        "$5^3 dot 5^4 = (5 dot 5 dot 5) dot (5 dot 5 dot 5 dot 5)$: son siete cincos.",
        "$5^3 dot 5^4 = 5^(3 + 4) = 5^7$"
       ],
       "ver": {
        "pagina": "notacion.html",
        "modo": "potencias",
        "datos": {
         "tipo": "producto",
         "a": 5,
         "m": 3,
         "n": 4,
         "b": 0
        }
       }
      },
      {
       "enunciado": "$7^8 : 7^5$",
       "pasos": [
        "Se tachan cinco sietes de arriba con cinco de abajo y quedan tres.",
        "$7^8 : 7^5 = 7^(8 - 5) = 7^3$"
       ],
       "ver": {
        "pagina": "notacion.html",
        "modo": "potencias",
        "datos": {
         "tipo": "cociente",
         "a": 7,
         "m": 8,
         "n": 5,
         "b": 0
        }
       }
      }
     ]
    },
    {
     "idea": "Las potencias de $10$ son un $1$ seguido de ceros: $10^4 = 10~000$ (cuatro ceros). Con exponente negativo el número es pequeño: $10^(-3) = 0,001$.",
     "ejemplos": [
      {
       "enunciado": "$10^6$ y $10^(-2)$",
       "pasos": [
        "$10^6 = 1~000~000$, un millón (seis ceros).",
        "$10^(-2) = 1/100 = 0,01$"
       ]
      }
     ]
    },
    {
     "idea": "En *notación científica* un número se escribe como un número entre $1$ y $10$ multiplicado por una potencia de $10$. Sirve para números muy grandes o muy pequeños.",
     "ejemplos": [
      {
       "enunciado": "45~000~000",
       "pasos": [
        "Pongo la coma detrás de la primera cifra: $4,5$.",
        "Para volver a 45~000~000 hay que mover la coma $7$ lugares a la derecha.",
        "45~000~000 $= 4,5 dot 10^7$"
       ],
       "ver": {
        "pagina": "notacion.html",
        "modo": "aCientifica",
        "datos": {
         "numero": "45000000"
        }
       }
      },
      {
       "enunciado": "0,0003",
       "pasos": [
        "La primera cifra que no es cero es el $3$.",
        "Desde 0,0003 hasta $3$ la coma se mueve $4$ lugares a la derecha; como el número es pequeño, el exponente es negativo.",
        "0,0003 $= 3 dot 10^(-4)$"
       ],
       "ver": {
        "pagina": "notacion.html",
        "modo": "aCientifica",
        "datos": {
         "numero": "0,0003"
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Calcula:",
       "items": [
        {
         "q": "$3^4$",
         "solucion": "$81$",
         "pasos": [
          "$3 dot 3 dot 3 dot 3 = 81$"
         ]
        },
        {
         "q": "$(-2)^3$",
         "solucion": "$-8$",
         "pasos": [
          "$(-2) dot (-2) dot (-2) = -8$ (exponente impar: negativo)."
         ]
        },
        {
         "q": "$10^5$",
         "solucion": "$100~000$",
         "pasos": [
          "Un $1$ y cinco ceros."
         ]
        },
        {
         "q": "$(-1)^6$",
         "solucion": "$1$",
         "pasos": [
          "Exponente par: positivo. $1$ por sí mismo siempre da $1$."
         ]
        }
       ]
      },
      {
       "pide": "Escribe como una sola potencia:",
       "items": [
        {
         "q": "$2^4 dot 2^3$",
         "solucion": "$2^7$",
         "pasos": [
          "Misma base y multiplicación: se suman los exponentes, $4 + 3 = 7$."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "potencias",
          "datos": {
           "tipo": "producto",
           "a": 2,
           "m": 4,
           "n": 3,
           "b": 0
          }
         }
        },
        {
         "q": "$3^9 : 3^4$",
         "solucion": "$3^5$",
         "pasos": [
          "Misma base y división: se restan los exponentes, $9 - 4 = 5$."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "potencias",
          "datos": {
           "tipo": "cociente",
           "a": 3,
           "m": 9,
           "n": 4,
           "b": 0
          }
         }
        },
        {
         "q": "$6^2 dot 6^5$",
         "solucion": "$6^7$",
         "pasos": [
          "$2 + 5 = 7$"
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "potencias",
          "datos": {
           "tipo": "producto",
           "a": 6,
           "m": 2,
           "n": 5,
           "b": 0
          }
         }
        },
        {
         "q": "$10^8 : 10^2$",
         "solucion": "$10^6$",
         "pasos": [
          "$8 - 2 = 6$"
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "potencias",
          "datos": {
           "tipo": "cociente",
           "a": 10,
           "m": 8,
           "n": 2,
           "b": 0
          }
         }
        }
       ]
      },
      {
       "pide": "Pablo dice que $2^3 dot 2^4 = 2^12$. ¿Tiene razón?",
       "solucion": "No: $2^3 dot 2^4 = 2^7$.",
       "pasos": [
        "Pablo ha multiplicado los exponentes, y hay que sumarlos.",
        "$2^3 dot 2^4 = (2 dot 2 dot 2) dot (2 dot 2 dot 2 dot 2)$: son siete doses, $2^7 = 128$."
       ],
       "ver": {
        "pagina": "notacion.html",
        "modo": "potencias",
        "datos": {
         "tipo": "producto",
         "a": 2,
         "m": 3,
         "n": 4,
         "b": 0
        }
       }
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Escribe en notación científica:",
       "items": [
        {
         "q": "3~800~000",
         "solucion": "$3,8 dot 10^6$",
         "pasos": [
          "Coma detrás del $3$: $3,8$.",
          "La coma se mueve $6$ lugares."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "aCientifica",
          "datos": {
           "numero": "3800000"
          }
         }
        },
        {
         "q": "520~000~000",
         "solucion": "$5,2 dot 10^8$",
         "pasos": [
          "Coma detrás del $5$: $5,2$.",
          "La coma se mueve $8$ lugares."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "aCientifica",
          "datos": {
           "numero": "520000000"
          }
         }
        },
        {
         "q": "0,00052",
         "solucion": "$5,2 dot 10^(-4)$",
         "pasos": [
          "La primera cifra que no es cero es el $5$: $5,2$.",
          "La coma se mueve $4$ lugares; número pequeño, exponente negativo."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "aCientifica",
          "datos": {
           "numero": "0,00052"
          }
         }
        },
        {
         "q": "0,07",
         "solucion": "$7 dot 10^(-2)$",
         "pasos": [
          "La coma se mueve $2$ lugares hasta el $7$."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "aCientifica",
          "datos": {
           "numero": "0,07"
          }
         }
        }
       ]
      },
      {
       "pide": "Escribe con todas sus cifras:",
       "items": [
        {
         "q": "$6,1 dot 10^5$",
         "solucion": "610~000",
         "pasos": [
          "Muevo la coma $5$ lugares a la derecha y relleno con ceros."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "desdeCientifica",
          "datos": {
           "mantisa": "6,1",
           "exponente": 5
          }
         }
        },
        {
         "q": "$2 dot 10^(-3)$",
         "solucion": "0,002",
         "pasos": [
          "Exponente negativo: muevo la coma $3$ lugares a la izquierda."
         ],
         "ver": {
          "pagina": "notacion.html",
          "modo": "desdeCientifica",
          "datos": {
           "mantisa": "2",
           "exponente": -3
          }
         }
        }
       ]
      },
      {
       "pide": "La distancia de la Tierra al Sol es de unos 150~000~000~km. Escríbela en notación científica.",
       "solucion": "$1,5 dot 10^8$~km",
       "pasos": [
        "Coma detrás del $1$: $1,5$.",
        "La coma se mueve $8$ lugares."
       ],
       "ver": {
        "pagina": "notacion.html",
        "modo": "aCientifica",
        "datos": {
         "numero": "150000000"
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "porcentajes",
   "parte": "Números",
   "titulo": "Fracciones, decimales y porcentajes",
   "recuerda": [
    "$20 %$ de $80$: el $10 %$ es $8$, así que el $20 %$ es $16$.",
    "¿Qué $%$ es $9$ de $25$? $9 : 25 dot 100 = 36 %$"
   ],
   "teoria": [
    {
     "idea": "Un *porcentaje* es una fracción con denominador $100$: $35 %$ quiere decir $35$ de cada $100$, es decir, $35/100 = 0,35$.",
     "ejemplos": [
      {
       "enunciado": "Los más usados",
       "pasos": [
        "$1/2 = 0,5 = 50 %$",
        "$1/4 = 0,25 = 25 %$",
        "$3/4 = 0,75 = 75 %$",
        "$1/10 = 0,1 = 10 %$",
        "$1/5 = 0,2 = 20 %$"
       ]
      }
     ]
    },
    {
     "idea": "De fracción a decimal: se *divide* el numerador entre el denominador. De decimal a porcentaje: se *multiplica por $100$*.",
     "ejemplos": [
      {
       "enunciado": "$3/8$ como decimal y como porcentaje",
       "pasos": [
        "$3 : 8 = 0,375$",
        "$0,375 dot 100 = 37,5 %$"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "formas",
        "datos": {
         "n": 3,
         "d": 8,
         "desde": "fraccion"
        }
       }
      }
     ]
    },
    {
     "idea": "Para calcular un *porcentaje de una cantidad* se puede empezar por el $10 %$ (dividir entre $10$) o por el $1 %$ (dividir entre $100$), y desde ahí sumar o multiplicar.",
     "ejemplos": [
      {
       "enunciado": "$20 %$ de $80$",
       "pasos": [
        "$10 %$ de $80$: $80 : 10 = 8$.",
        "$20 %$ es el doble: $16$.",
        "También se puede multiplicar por el decimal: $0,2 dot 80 = 16$."
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "de",
        "datos": {
         "p": 20,
         "total": 80
        }
       }
      },
      {
       "enunciado": "$15 %$ de $60$",
       "pasos": [
        "$10 %$ de $60$ es $6$; el $5 %$ es la mitad, $3$.",
        "$15 %$ es $6 + 3 = 9$."
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "de",
        "datos": {
         "p": 15,
         "total": 60
        }
       }
      },
      {
       "enunciado": "$120 %$ de $50$",
       "pasos": [
        "El $100 %$ es todo: $50$. El $20 %$ es $10$.",
        "$120 %$ es $50 + 10 = 60$: más que el total."
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "de",
        "datos": {
         "p": 120,
         "total": 50
        }
       }
      },
      {
       "enunciado": "$0,5 %$ de $400$",
       "pasos": [
        "El $1 %$ de $400$ es $400 : 100 = 4$.",
        "El $0,5 %$ es la mitad: $2$."
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "de",
        "datos": {
         "p": 0.5,
         "total": 400
        }
       }
      }
     ]
    },
    {
     "idea": "Para saber *qué porcentaje* es una parte del total, se divide la parte entre el total y se multiplica por $100$.",
     "ejemplos": [
      {
       "enunciado": "En una clase de $25$, $9$ llevan gafas. ¿Qué porcentaje es?",
       "pasos": [
        "$9 : 25 = 0,36$",
        "$0,36 dot 100 = 36 %$"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "que",
        "datos": {
         "parte": 9,
         "total": 25
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Escribe cada número de las otras dos formas (fracción, decimal o porcentaje):",
       "items": [
        {
         "q": "$3/4$",
         "solucion": "$0,75$ y $75 %$",
         "pasos": [
          "$3 : 4 = 0,75$",
          "$0,75 dot 100 = 75 %$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "formas",
          "datos": {
           "n": 3,
           "d": 4,
           "desde": "fraccion"
          }
         }
        },
        {
         "q": "$0,2$",
         "solucion": "$2/10 = 1/5$ y $20 %$",
         "pasos": [
          "$0,2$ son $2$ décimos: $2/10 = 1/5$.",
          "$0,2 dot 100 = 20 %$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "formas",
          "datos": {
           "n": 1,
           "d": 5,
           "desde": "fraccion"
          }
         }
        },
        {
         "q": "$35 %$",
         "solucion": "$35/100 = 7/20$ y $0,35$",
         "pasos": [
          "$35 %$ es $35/100$; simplifico entre $5$: $7/20$.",
          "$35 : 100 = 0,35$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "formas",
          "datos": {
           "n": 7,
           "d": 20,
           "desde": "porcentaje"
          }
         }
        },
        {
         "q": "$1/8$",
         "solucion": "$0,125$ y $12,5 %$",
         "pasos": [
          "$1 : 8 = 0,125$",
          "$0,125 dot 100 = 12,5 %$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "formas",
          "datos": {
           "n": 1,
           "d": 8,
           "desde": "fraccion"
          }
         }
        }
       ]
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Calcula:",
       "items": [
        {
         "q": "$10 %$ de $350$",
         "solucion": "$35$",
         "pasos": [
          "$350 : 10 = 35$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 10,
           "total": 350
          }
         }
        },
        {
         "q": "$25 %$ de $80$",
         "solucion": "$20$",
         "pasos": [
          "El $25 %$ es la cuarta parte: $80 : 4 = 20$."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 25,
           "total": 80
          }
         }
        },
        {
         "q": "$15 %$ de $40$",
         "solucion": "$6$",
         "pasos": [
          "$10 %$: $4$. $5 %$: $2$.",
          "$4 + 2 = 6$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 15,
           "total": 40
          }
         }
        },
        {
         "q": "$30 %$ de $90$",
         "solucion": "$27$",
         "pasos": [
          "$10 %$: $9$.",
          "$30 %$: $3 dot 9 = 27$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 30,
           "total": 90
          }
         }
        }
       ]
      },
      {
       "pide": "Calcula:",
       "items": [
        {
         "q": "$150 %$ de $40$",
         "solucion": "$60$",
         "pasos": [
          "$100 %$: $40$. $50 %$: $20$.",
          "$40 + 20 = 60$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 150,
           "total": 40
          }
         }
        },
        {
         "q": "$1 %$ de $700$",
         "solucion": "$7$",
         "pasos": [
          "$700 : 100 = 7$"
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 1,
           "total": 700
          }
         }
        },
        {
         "q": "$0,5 %$ de $600$",
         "solucion": "$3$",
         "pasos": [
          "$1 %$: $6$.",
          "$0,5 %$ es la mitad: $3$."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "de",
          "datos": {
           "p": 0.5,
           "total": 600
          }
         }
        }
       ]
      },
      {
       "pide": "De los $40$ estudiantes de 2º~ESO de un instituto, $14$ hacen deporte por la tarde. ¿Qué porcentaje es?",
       "solucion": "El $35 %$.",
       "pasos": [
        "$14 : 40 = 0,35$",
        "$0,35 dot 100 = 35 %$"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "que",
        "datos": {
         "parte": 14,
         "total": 40
        }
       }
      },
      {
       "pide": "Lucas dice que el $50 %$ de $30$ da lo mismo que el $30 %$ de $50$. Compruébalo.",
       "solucion": "Tiene razón: los dos dan $15$.",
       "pasos": [
        "$50 %$ de $30$ es la mitad de $30$: $15$.",
        "$30 %$ de $50$: el $10 %$ es $5$, y el $30 %$, $15$.",
        "En los dos casos se multiplica $30 dot 50$ y se divide entre $100$."
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "de",
        "datos": {
         "p": 50,
         "total": 30
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "directa",
   "parte": "Proporcionalidad",
   "titulo": "Proporcionalidad directa",
   "recuerda": [
    "Calcula lo que corresponde a $1$ y multiplica.",
    "$4$~kg cuestan $10$~€: $1$~kg, $2,50$~€; $6$~kg, $15$~€."
   ],
   "teoria": [
    {
     "idea": "Dos magnitudes son *directamente proporcionales* si, cuando una se hace el doble, la otra también se hace el doble (y el triple, el triple…).",
     "ejemplos": [
      {
       "enunciado": "Naranjas a $2$~€ el kilo",
       "pasos": [
        "$1$~kg: $2$~€. $2$~kg: $4$~€. $3$~kg: $6$~€.",
        "Más kilos, más dinero, y en la misma proporción."
       ]
      }
     ]
    },
    {
     "idea": "Un truco que siempre funciona: calcular primero lo que corresponde a *una* unidad (reducción a la unidad) y después multiplicar.",
     "ejemplos": [
      {
       "enunciado": "$4$~kg de manzanas cuestan $10$~€. ¿Cuánto cuestan $6$~kg?",
       "pasos": [
        "$1$~kg: $10 : 4 = 2,50$~€.",
        "$6$~kg: $6 dot 2,50 = 15$~€."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "directa",
        "datos": {
         "a": 4,
         "ua": "kg",
         "b": 10,
         "ub": "€",
         "x": 6
        }
       }
      },
      {
       "enunciado": "Un coche gasta $6$ litros cada $100$~km. ¿Cuánto gasta en $250$~km?",
       "pasos": [
        "En $50$~km, la mitad: $3$ litros.",
        "$250$~km son $5$ veces $50$~km: $5 dot 3 = 15$ litros."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "directa",
        "datos": {
         "a": 100,
         "ua": "km",
         "b": 6,
         "ub": "L",
         "x": 250
        }
       }
      }
     ]
    },
    {
     "idea": "*Reparto proporcional*: se reparte según lo que ha puesto cada uno. Se suma lo que han puesto entre todos y se calcula cuánto toca por cada euro puesto.",
     "ejemplos": [
      {
       "enunciado": "Ana, Bruno y Carla ponen $2$, $4$ y $6$~€ para un décimo de lotería y ganan $36$~€.",
       "pasos": [
        "Entre todos han puesto $2 + 4 + 6 = 12$~€.",
        "Por cada euro puesto: $36 : 12 = 3$~€.",
        "Ana: $2 dot 3 = 6$~€. Bruno: $4 dot 3 = 12$~€. Carla: $6 dot 3 = 18$~€.",
        "Comprobación: $6 + 12 + 18 = 36$ ✓"
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "reparto",
        "datos": {
         "p1": 2,
         "p2": 4,
         "p3": 6,
         "total": 36,
         "nombres": "Ana, Bruno, Carla"
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "$3$ cuadernos cuestan $4,50$~€. ¿Cuánto cuestan $7$ cuadernos?",
       "solucion": "$10,50$~€",
       "pasos": [
        "$1$ cuaderno: $4,50 : 3 = 1,50$~€.",
        "$7$ cuadernos: $7 dot 1,50 = 10,50$~€."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "directa",
        "datos": {
         "a": 3,
         "ua": "cuadernos",
         "b": 4.5,
         "ub": "€",
         "x": 7
        }
       }
      },
      {
       "pide": "Para un bizcocho de $4$ personas se usan $200$~g de harina. ¿Cuánta harina hace falta para $10$ personas?",
       "solucion": "$500$~g",
       "pasos": [
        "$1$ persona: $200 : 4 = 50$~g.",
        "$10$ personas: $10 dot 50 = 500$~g."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "directa",
        "datos": {
         "a": 4,
         "ua": "personas",
         "b": 200,
         "ub": "g",
         "x": 10
        }
       }
      },
      {
       "pide": "Una impresora saca $45$ páginas en $3$ minutos. ¿Cuántas saca en $8$ minutos? ¿Cuánto tarda en sacar $120$?",
       "solucion": "$120$ páginas en $8$ minutos; tarda $8$ minutos en sacar $120$.",
       "pasos": [
        "En $1$ minuto: $45 : 3 = 15$ páginas.",
        "En $8$ minutos: $8 dot 15 = 120$ páginas.",
        "Para $120$ páginas: $120 : 15 = 8$ minutos."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "directa",
        "datos": {
         "a": 3,
         "ua": "min",
         "b": 45,
         "ub": "páginas",
         "x": 8
        }
       }
      }
     ]
    },
    {
     "enunciado": "Iris y Pablo compran un videojuego de segunda mano: Iris pone $15$~€ y Pablo, $25$~€. Después lo venden por $60$~€ y se reparten el dinero de forma proporcional a lo que puso cada uno.",
     "apartados": [
      {
       "pide": "¿Cuánto pusieron entre los dos? ¿Cuánto les toca por cada euro que pusieron?",
       "solucion": "Pusieron $40$~€; toca $1,50$~€ por cada euro.",
       "pasos": [
        "$15 + 25 = 40$~€.",
        "$60 : 40 = 1,50$~€ por cada euro."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "reparto",
        "datos": {
         "p1": 15,
         "p2": 25,
         "p3": 0,
         "total": 60,
         "nombres": "Iris, Pablo"
        }
       }
      },
      {
       "pide": "¿Cuánto le toca a cada uno?",
       "solucion": "Iris, $22,50$~€; Pablo, $37,50$~€.",
       "pasos": [
        "Iris: $15 dot 1,50 = 22,50$~€.",
        "Pablo: $25 dot 1,50 = 37,50$~€."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "reparto",
        "datos": {
         "p1": 15,
         "p2": 25,
         "p3": 0,
         "total": 60,
         "nombres": "Iris, Pablo"
        }
       }
      },
      {
       "pide": "Comprueba que entre los dos suman $60$~€. ¿Por qué no es justo darles $30$~€ a cada uno?",
       "solucion": "$22,50 + 37,50 = 60$ ✓. Porque Pablo puso más dinero.",
       "pasos": [
        "$22,50 + 37,50 = 60$~€ ✓",
        "Pablo puso más que Iris, así que le corresponde más: cada uno recibe $1,50$~€ por cada euro que puso."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "reparto",
        "datos": {
         "p1": 15,
         "p2": 25,
         "p3": 0,
         "total": 60,
         "nombres": "Iris, Pablo"
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "inversa",
   "parte": "Proporcionalidad",
   "titulo": "Proporcionalidad inversa",
   "recuerda": [
    "Calcula lo que tardaría uno solo (multiplicando) y después divide.",
    "$4$ grifos, $6$~h: $1$ grifo, $24$~h; $3$ grifos, $8$~h."
   ],
   "teoria": [
    {
     "idea": "Dos magnitudes son *inversamente proporcionales* si, cuando una se hace el doble, la otra se hace la mitad (y el triple, la tercera parte…). Por ejemplo: más personas trabajando, menos tiempo.",
     "ejemplos": [
      {
       "enunciado": "$2$ personas tardan $6$ horas en pintar una valla. ¿Cuánto tarda $1$ sola? ¿Y $3$?",
       "pasos": [
        "Una sola hace todo el trabajo: tarda el doble, $12$ horas.",
        "Tres personas se reparten esas $12$ horas: $12 : 3 = 4$ horas."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "inversa",
        "datos": {
         "a": 2,
         "ua": "personas",
         "b": 6,
         "ub": "h",
         "x": 3
        }
       }
      }
     ]
    },
    {
     "idea": "Un truco que siempre funciona: primero se calcula lo que tardaría *uno solo* (multiplicando) y después se divide entre los que hay.",
     "ejemplos": [
      {
       "enunciado": "$4$ grifos llenan un depósito en $6$ horas. ¿Cuánto tardan $3$ grifos?",
       "pasos": [
        "$1$ grifo solo: $4 dot 6 = 24$ horas.",
        "$3$ grifos: $24 : 3 = 8$ horas."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "inversa",
        "datos": {
         "a": 4,
         "ua": "grifos",
         "b": 6,
         "ub": "h",
         "x": 3
        }
       }
      }
     ]
    },
    {
     "idea": "No todo es proporcional. Antes de calcular, pregúntate: si una se hace el doble, ¿la otra se hace el doble, la mitad o ninguna de las dos cosas?",
     "ejemplos": [
      {
       "enunciado": "Entradas de cine y lo que se paga",
       "pasos": [
        "El doble de entradas, el doble de dinero: *directa*."
       ]
      },
      {
       "enunciado": "Velocidad y tiempo de un viaje",
       "pasos": [
        "El doble de rápido, la mitad de tiempo: *inversa*."
       ]
      },
      {
       "enunciado": "Edad y altura de una persona",
       "pasos": [
        "A los $20$ años no se mide el doble que a los $10$: *ninguna de las dos*."
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "$5$ grifos llenan una piscina en $12$ horas. ¿Cuánto tardan $3$ grifos?",
       "solucion": "$20$ horas.",
       "pasos": [
        "$1$ grifo: $5 dot 12 = 60$ horas.",
        "$3$ grifos: $60 : 3 = 20$ horas."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "inversa",
        "datos": {
         "a": 5,
         "ua": "grifos",
         "b": 12,
         "ub": "h",
         "x": 3
        }
       }
      },
      {
       "pide": "A $60$~km/h, un viaje dura $2$ horas. ¿Cuánto dura a $80$~km/h?",
       "solucion": "$1,5$ horas (hora y media).",
       "pasos": [
        "El viaje tiene $60 dot 2 = 120$~km.",
        "A $80$~km/h: $120 : 80 = 1,5$ horas."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "inversa",
        "datos": {
         "a": 60,
         "ua": "km/h",
         "b": 2,
         "ub": "h",
         "x": 80
        }
       }
      },
      {
       "pide": "Un saco de pienso dura $30$ días para $2$ perros. ¿Cuántos días dura para $3$ perros? ¿Y para $5$?",
       "solucion": "$20$ días para $3$ perros y $12$ días para $5$.",
       "pasos": [
        "Para $1$ perro duraría $2 dot 30 = 60$ días.",
        "$3$ perros: $60 : 3 = 20$ días. $5$ perros: $60 : 5 = 12$ días."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "inversa",
        "datos": {
         "a": 2,
         "ua": "perros",
         "b": 30,
         "ub": "días",
         "x": 3
        }
       }
      }
     ]
    },
    {
     "enunciado": "¿Son directamente proporcionales, inversamente proporcionales o ninguna de las dos cosas?",
     "apartados": [
      {
       "pide": "",
       "items": [
        {
         "q": "Los kilos de patatas que compro y lo que pago.",
         "solucion": "Directa.",
         "pasos": [
          "El doble de kilos, el doble de dinero."
         ]
        },
        {
         "q": "Los amigos que pagan un regalo de $60$~€ y lo que pone cada uno.",
         "solucion": "Inversa.",
         "pasos": [
          "El doble de amigos, cada uno pone la mitad: $60$ entre $2$ son $30$~€; entre $4$, $15$~€."
         ]
        },
        {
         "q": "La edad de una persona y su peso.",
         "solucion": "Ninguna de las dos.",
         "pasos": [
          "Con el doble de edad no se pesa el doble ni la mitad."
         ]
        },
        {
         "q": "Los litros de gasolina y los kilómetros que recorre un coche.",
         "solucion": "Directa.",
         "pasos": [
          "Con el doble de gasolina, el doble de kilómetros."
         ]
        },
        {
         "q": "La velocidad de un ciclista y lo que tarda en recorrer $20$~km.",
         "solucion": "Inversa.",
         "pasos": [
          "El doble de rápido, la mitad de tiempo."
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "aumentos",
   "parte": "Proporcionalidad",
   "titulo": "Aumentos y descuentos",
   "recuerda": [
    "Bajar un $20 %$ es pagar el $80 %$: $dot 0,8$",
    "Subir un $7 %$ es pagar el $107 %$: $dot 1,07$"
   ],
   "teoria": [
    {
     "idea": "Un descuento del $20 %$ quiere decir que se quita el $20 %$ del precio. Se puede calcular lo que se quita y restarlo.",
     "ejemplos": [
      {
       "enunciado": "Unas zapatillas de $50$~€ con un $20 %$ de descuento",
       "pasos": [
        "$20 %$ de $50$: $10$~€.",
        "$50 - 10 = 40$~€."
       ]
      }
     ]
    },
    {
     "idea": "Más rápido: si me quitan el $20 %$, pago el $80 %$, así que multiplico por $0,8$ de una vez. Si me suben un $7 %$ (como el IGIC), pago el $107 %$ y multiplico por $1,07$.",
     "ejemplos": [
      {
       "enunciado": "Las mismas zapatillas",
       "pasos": [
        "$100 % - 20 % = 80 %$",
        "$50 dot 0,8 = 40$~€"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "variacion",
        "datos": {
         "total": 50,
         "p": 20,
         "sentido": "baja"
        }
       }
      },
      {
       "enunciado": "Un patinete de $200$~€ más el $7 %$ de IGIC",
       "pasos": [
        "$100 % + 7 % = 107 %$",
        "$200 dot 1,07 = 214$~€"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "variacion",
        "datos": {
         "total": 200,
         "p": 7,
         "sentido": "sube"
        }
       }
      },
      {
       "enunciado": "Otros números por los que se multiplica",
       "pasos": [
        "Baja un $10 %$: $dot 0,9$. Baja un $25 %$: $dot 0,75$.",
        "Sube un $10 %$: $dot 1,1$. Sube un $50 %$: $dot 1,5$."
       ]
      }
     ]
    },
    {
     "idea": "*¿Cuánto costaba antes?* Si sé el precio final, hago lo contrario: divido entre el mismo número.",
     "ejemplos": [
      {
       "enunciado": "Después de una rebaja del $25 %$ pago $36$~€. ¿Cuánto costaba?",
       "pasos": [
        "Pago el $75 %$: precio de antes $dot 0,75 = 36$.",
        "Precio de antes $= 36 : 0,75 = 48$~€.",
        "Comprobación: el $25 %$ de $48$ es $12$, y $48 - 12 = 36$ ✓"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "original",
        "datos": {
         "final": 36,
         "p": 25,
         "sentido": "baja"
        }
       }
      }
     ]
    },
    {
     "idea": "Cuidado: subir un $10 %$ y después bajar un $10 %$ *no* deja el precio igual, porque el segundo $10 %$ se calcula sobre otro precio.",
     "ejemplos": [
      {
       "enunciado": "$100$~€: sube un $10 %$ y después baja un $10 %$",
       "pasos": [
        "Sube: $100 dot 1,1 = 110$~€.",
        "Baja: $110 dot 0,9 = 99$~€. ¡No vuelve a $100$!"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "encadenados",
        "datos": {
         "total": 100,
         "p1": 10,
         "s1": "sube",
         "p2": 10,
         "s2": "baja"
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Calcula el precio final:",
       "items": [
        {
         "q": "Una camiseta de $25$~€ con un $20 %$ de descuento.",
         "solucion": "$20$~€",
         "pasos": [
          "Pago el $80 %$: $25 dot 0,8 = 20$~€."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 25,
           "p": 20,
           "sentido": "baja"
          }
         }
        },
        {
         "q": "Un abrigo de $80$~€ rebajado un $15 %$.",
         "solucion": "$68$~€",
         "pasos": [
          "Pago el $85 %$: $80 dot 0,85 = 68$~€.",
          "O bien: el $15 %$ de $80$ es $12$, y $80 - 12 = 68$."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 80,
           "p": 15,
           "sentido": "baja"
          }
         }
        },
        {
         "q": "Una bici de $300$~€ a la que se suma un $7 %$ de IGIC.",
         "solucion": "$321$~€",
         "pasos": [
          "Pago el $107 %$: $300 dot 1,07 = 321$~€."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 300,
           "p": 7,
           "sentido": "sube"
          }
         }
        }
       ]
      },
      {
       "pide": "¿Por qué número se multiplica en cada caso?",
       "items": [
        {
         "q": "Baja un $30 %$",
         "solucion": "$0,7$",
         "pasos": [
          "Queda el $70 %$."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 100,
           "p": 30,
           "sentido": "baja"
          }
         }
        },
        {
         "q": "Sube un $5 %$",
         "solucion": "$1,05$",
         "pasos": [
          "Queda el $105 %$."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 100,
           "p": 5,
           "sentido": "sube"
          }
         }
        },
        {
         "q": "Baja un $50 %$",
         "solucion": "$0,5$",
         "pasos": [
          "Queda la mitad, el $50 %$."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 100,
           "p": 50,
           "sentido": "baja"
          }
         }
        },
        {
         "q": "Sube un $100 %$",
         "solucion": "$2$",
         "pasos": [
          "Queda el $200 %$: el doble."
         ],
         "ver": {
          "pagina": "porcentajes.html",
          "modo": "variacion",
          "datos": {
           "total": 100,
           "p": 100,
           "sentido": "sube"
          }
         }
        }
       ]
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Después de una rebaja del $20 %$, un pantalón cuesta $32$~€. ¿Cuánto costaba antes?",
       "solucion": "$40$~€",
       "pasos": [
        "Pago el $80 %$: precio de antes $dot 0,8 = 32$.",
        "Precio de antes $= 32 : 0,8 = 40$~€.",
        "Comprobación: el $20 %$ de $40$ es $8$, y $40 - 8 = 32$ ✓"
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "original",
        "datos": {
         "final": 32,
         "p": 20,
         "sentido": "baja"
        }
       }
      },
      {
       "pide": "Un juego cuesta $40$~€. En enero sube un $25 %$ y en febrero baja un $25 %$. ¿Vuelve a costar $40$~€?",
       "solucion": "No: acaba costando $37,50$~€.",
       "pasos": [
        "Enero: $40 dot 1,25 = 50$~€.",
        "Febrero: $50 dot 0,75 = 37,50$~€.",
        "El $25 %$ de febrero se calcula sobre $50$, no sobre $40$: se quitan $12,50$~€ y se habían subido $10$~€."
       ],
       "ver": {
        "pagina": "porcentajes.html",
        "modo": "encadenados",
        "datos": {
         "total": 40,
         "p1": 25,
         "s1": "sube",
         "p2": 25,
         "s2": "baja"
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "barato",
   "parte": "Proporcionalidad",
   "titulo": "¿Cuál sale más barato?",
   "recuerda": [
    "Calcula el precio de una unidad en cada oferta.",
    "$4$ yogures por $2,40$~€ son $0,60$~€ cada uno."
   ],
   "teoria": [
    {
     "idea": "Para comparar dos ofertas con cantidades distintas, se calcula cuánto cuesta *una unidad* (un yogur, un litro, un kilo…) en cada una.",
     "ejemplos": [
      {
       "enunciado": "Pack A: $4$ yogures por $2,40$~€. Pack B: $6$ yogures por $3,30$~€.",
       "pasos": [
        "A: $2,40 : 4 = 0,60$~€ cada yogur.",
        "B: $3,30 : 6 = 0,55$~€ cada yogur.",
        "Sale más barato el pack B."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "barato",
        "datos": {
         "qa": 4,
         "pa": 2.4,
         "qb": 6,
         "pb": 3.3,
         "unidad": "yogur"
        }
       }
      }
     ]
    },
    {
     "idea": "Que un paquete cueste más dinero no quiere decir que sea más caro: puede traer mucho más.",
     "ejemplos": [
      {
       "enunciado": "Agua: botella de $1,5$~L por $0,60$~€ o garrafa de $5$~L por $1,75$~€.",
       "pasos": [
        "Botella: $0,60 : 1,5 = 0,40$~€ el litro.",
        "Garrafa: $1,75 : 5 = 0,35$~€ el litro.",
        "La garrafa cuesta más, pero el litro sale más barato."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "barato",
        "datos": {
         "qa": 1.5,
         "pa": 0.6,
         "qb": 5,
         "pb": 1.75,
         "unidad": "L"
        }
       }
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "¿Qué oferta sale más barata? Explica cómo lo sabes.",
     "apartados": [
      {
       "pide": "Arroz: paquete de $1$~kg por $1,20$~€ o paquete de $3$~kg por $3,30$~€.",
       "solucion": "El de $3$~kg.",
       "pasos": [
        "$1$~kg: $1,20$~€ el kilo.",
        "$3$~kg: $3,30 : 3 = 1,10$~€ el kilo.",
        "Sale más barato el paquete de $3$~kg."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "barato",
        "datos": {
         "qa": 1,
         "pa": 1.2,
         "qb": 3,
         "pb": 3.3,
         "unidad": "kg"
        }
       }
      },
      {
       "pide": "Detergente: botella de $2$ litros por $5,40$~€ o botella de $3$ litros por $7,50$~€.",
       "solucion": "La de $3$ litros.",
       "pasos": [
        "$2$ litros: $5,40 : 2 = 2,70$~€ el litro.",
        "$3$ litros: $7,50 : 3 = 2,50$~€ el litro.",
        "Sale más barata la de $3$ litros."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "barato",
        "datos": {
         "qa": 2,
         "pa": 5.4,
         "qb": 3,
         "pb": 7.5,
         "unidad": "L"
        }
       }
      },
      {
       "pide": "Galletas: caja de $500$~g por $2,25$~€ o caja de $800$~g por $3,40$~€.",
       "solucion": "La de $800$~g.",
       "pasos": [
        "Comparo el precio de $100$~g. Caja de $500$~g: son $5$ veces $100$~g, $2,25 : 5 = 0,45$~€.",
        "Caja de $800$~g: $3,40 : 8 = 0,425$~€, menos de $0,43$~€.",
        "Sale más barata la caja de $800$~g."
       ],
       "ver": {
        "pagina": "proporcion.html",
        "modo": "barato",
        "datos": {
         "qa": 500,
         "pa": 2.25,
         "qb": 800,
         "pb": 3.4,
         "unidad": "g"
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "lenguaje",
   "parte": "Álgebra",
   "titulo": "Lenguaje algebraico",
   "recuerda": [
    "Un número: $x$. El doble: $2x$. La mitad: $x/2$. El siguiente: $x + 1$.",
    "Valor de $3x - 1$ con $x = 5$: $3 dot 5 - 1 = 14$"
   ],
   "teoria": [
    {
     "idea": "En álgebra se usa una *letra* (casi siempre la $x$) para un número que no conocemos o que puede cambiar.",
     "ejemplos": [
      {
       "enunciado": "De palabras a álgebra",
       "pasos": [
        "Un número: $x$",
        "El doble de un número: $2x$",
        "El triple: $3x$",
        "La mitad: $x/2$",
        "Un número más $5$: $x + 5$",
        "El siguiente de un número: $x + 1$",
        "El cuadrado de un número: $x^2$"
       ]
      }
     ]
    },
    {
     "idea": "$2x$ quiere decir $2 dot x$: entre un número y una letra no se escribe el punto, pero hay una multiplicación.",
     "ejemplos": [
      {
       "enunciado": "Si $x = 7$, ¿cuánto vale $2x$?",
       "pasos": [
        "$2x = 2 dot 7 = 14$, no $27$."
       ]
      }
     ]
    },
    {
     "idea": "El orden de las palabras importa. El *paréntesis* dice qué se hace primero.",
     "ejemplos": [
      {
       "enunciado": "«El doble de un número, más $4$» y «el doble de la suma de un número y $4$»",
       "pasos": [
        "La primera: se dobla el número y después se suma $4$: $2x + 4$.",
        "La segunda: primero se suma y después se dobla todo: $2(x + 4)$.",
        "Con $x = 3$: $2 dot 3 + 4 = 10$, pero $2 dot (3 + 4) = 14$. No son lo mismo."
       ]
      }
     ]
    },
    {
     "idea": "Calcular el *valor numérico* de una expresión es cambiar la letra por un número y hacer las operaciones, en el orden de siempre.",
     "ejemplos": [
      {
       "enunciado": "$3x - 1$ cuando $x = 5$",
       "pasos": [
        "$3 dot 5 - 1 = 15 - 1 = 14$"
       ]
      },
      {
       "enunciado": "$5 - 2x$ cuando $x = -3$",
       "pasos": [
        "El negativo se escribe entre paréntesis: $5 - 2 dot (-3)$.",
        "$2 dot (-3) = -6$, y $5 - (-6) = 5 + 6 = 11$."
       ]
      },
      {
       "enunciado": "$x^2 + 2x$ cuando $x = 3$",
       "pasos": [
        "$3^2 + 2 dot 3 = 9 + 6 = 15$"
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Escribe en lenguaje algebraico:",
       "items": [
        {
         "q": "Un número menos $8$.",
         "solucion": "$x - 8$",
         "pasos": []
        },
        {
         "q": "El triple de un número.",
         "solucion": "$3x$",
         "pasos": []
        },
        {
         "q": "La mitad de un número.",
         "solucion": "$x/2$",
         "pasos": []
        },
        {
         "q": "El doble de un número, más $3$.",
         "solucion": "$2x + 3$",
         "pasos": [
          "Primero se dobla y después se suma."
         ]
        },
        {
         "q": "El siguiente de un número.",
         "solucion": "$x + 1$",
         "pasos": []
        },
        {
         "q": "El cuadrado de un número.",
         "solucion": "$x^2$",
         "pasos": [
          "$x^2 = x dot x$"
         ]
        }
       ]
      },
      {
       "pide": "Sara tiene $x$ años. Escribe:",
       "items": [
        {
         "q": "Su edad dentro de $4$ años.",
         "solucion": "$x + 4$",
         "pasos": []
        },
        {
         "q": "Su edad hace $2$ años.",
         "solucion": "$x - 2$",
         "pasos": []
        },
        {
         "q": "La edad de su padre, que tiene el triple que ella.",
         "solucion": "$3x$",
         "pasos": []
        },
        {
         "q": "La edad de su hermana, que tiene $5$ años menos que ella.",
         "solucion": "$x - 5$",
         "pasos": []
        }
       ]
      },
      {
       "pide": "Escribe con palabras lo que dice cada expresión:",
       "items": [
        {
         "q": "$x + 10$",
         "solucion": "Un número más $10$.",
         "pasos": []
        },
        {
         "q": "$4x$",
         "solucion": "El cuádruple de un número (cuatro veces el número).",
         "pasos": []
        },
        {
         "q": "$x/3$",
         "solucion": "La tercera parte de un número.",
         "pasos": []
        },
        {
         "q": "$2x - 1$",
         "solucion": "El doble de un número, menos $1$.",
         "pasos": []
        }
       ]
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Calcula el valor de $5x - 2$ cuando $x = 3$, cuando $x = 0$ y cuando $x = -1$.",
       "solucion": "$13$, $-2$ y $-7$.",
       "pasos": [
        "$x = 3$: $5 dot 3 - 2 = 15 - 2 = 13$",
        "$x = 0$: $5 dot 0 - 2 = 0 - 2 = -2$",
        "$x = -1$: $5 dot (-1) - 2 = -5 - 2 = -7$"
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "5 · 3 - 2"
        }
       }
      },
      {
       "pide": "Calcula el valor de $x^2 + 3$ cuando $x = 2$ y cuando $x = -2$, y el de $4(a - 1)$ cuando $a = 6$.",
       "solucion": "$7$, $7$ y $20$.",
       "pasos": [
        "$x = 2$: $2^2 + 3 = 4 + 3 = 7$",
        "$x = -2$: $(-2)^2 + 3 = 4 + 3 = 7$ (menos por menos, más)",
        "$a = 6$: $4 dot (6 - 1) = 4 dot 5 = 20$"
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "4 · (6 - 1)"
        }
       }
      },
      {
       "pide": "Eva dice que $3x^2$ vale $36$ cuando $x = 2$. ¿Tiene razón?",
       "solucion": "No: vale $12$.",
       "pasos": [
        "La potencia va antes que la multiplicación: $3 dot 2^2 = 3 dot 4 = 12$.",
        "Eva ha calculado $(3 dot 2)^2 = 6^2 = 36$: ha multiplicado primero."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "situaciones",
   "parte": "Álgebra",
   "titulo": "Expresiones que describen situaciones",
   "recuerda": [
    "Calcula $1$, $2$ y $3$ casos y mira qué se repite.",
    "$5$~€ fijos y $3$~€ por hora: $5 + 3h$"
   ],
   "teoria": [
    {
     "idea": "Para escribir la expresión de una situación, calcula primero unos cuantos casos con números y fíjate en qué se repite.",
     "ejemplos": [
      {
       "enunciado": "Alquilar una bici cuesta $5$~€ fijos más $3$~€ por cada hora.",
       "pasos": [
        "$1$ hora: $5 + 3 dot 1 = 8$~€.",
        "$2$ horas: $5 + 3 dot 2 = 11$~€.",
        "$3$ horas: $5 + 3 dot 3 = 14$~€.",
        "Siempre es «$5$ más $3$ por las horas». Con $h$ horas: $5 + 3h$."
       ]
      },
      {
       "enunciado": "Un depósito tiene $200$ litros y pierde $8$ litros cada hora.",
       "pasos": [
        "Después de $1$ hora: $200 - 8 = 192$ litros; de $2$ horas, $200 - 16 = 184$.",
        "Después de $t$ horas: $200 - 8t$.",
        "A las $10$ horas: $200 - 8 dot 10 = 120$ litros."
       ]
      }
     ]
    },
    {
     "idea": "En geometría, las letras sirven para los lados que no conocemos.",
     "ejemplos": [
      {
       "enunciado": "Un rectángulo mide $x$ de ancho y $2$~cm más de largo.",
       "pasos": [
        "Largo: $x + 2$.",
        "Perímetro (los cuatro lados): $x + (x + 2) + x + (x + 2) = 4x + 4$."
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Una academia cobra $30$~€ de matrícula y $25$~€ cada mes.",
     "apartados": [
      {
       "pide": "¿Cuánto se paga en total por $1$, $2$ y $3$ meses?",
       "solucion": "$55$, $80$ y $105$~€.",
       "pasos": [
        "$1$ mes: $30 + 25 = 55$~€.",
        "$2$ meses: $30 + 25 dot 2 = 80$~€.",
        "$3$ meses: $30 + 25 dot 3 = 105$~€."
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "30 + 25 · 3"
        }
       }
      },
      {
       "pide": "Escribe lo que se paga por $m$ meses.",
       "solucion": "$30 + 25m$",
       "pasos": [
        "Se repite: $30$ más $25$ por los meses."
       ]
      },
      {
       "pide": "¿Cuánto se paga por un curso entero de $9$ meses?",
       "solucion": "$255$~€",
       "pasos": [
        "$30 + 25 dot 9 = 30 + 225 = 255$~€"
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "30 + 25 · 9"
        }
       }
      }
     ]
    },
    {
     "enunciado": "Una vela mide $24$~cm y cada hora se gastan $3$~cm.",
     "apartados": [
      {
       "pide": "¿Cuánto mide después de $1$, $2$ y $5$ horas?",
       "solucion": "$21$, $18$ y $9$~cm.",
       "pasos": [
        "$24 - 3 = 21$; $24 - 3 dot 2 = 18$; $24 - 3 dot 5 = 9$."
       ],
       "ver": {
        "pagina": "jerarquia.html",
        "modo": "resolver",
        "datos": {
         "expresion": "24 - 3 · 5"
        }
       }
      },
      {
       "pide": "Escribe lo que mide después de $t$ horas.",
       "solucion": "$24 - 3t$",
       "pasos": []
      },
      {
       "pide": "¿Cuántas horas tarda en gastarse entera? ¿Tiene sentido calcular cuánto mide a las $10$ horas?",
       "solucion": "Tarda $8$ horas. A las $10$ horas no tiene sentido.",
       "pasos": [
        "Se gasta entera cuando ha perdido los $24$~cm: $24 : 3 = 8$ horas.",
        "A las $10$ horas saldría $24 - 30 = -6$~cm: una vela no puede medir menos de cero."
       ]
      }
     ]
    },
    {
     "enunciado": "Un rectángulo tiene de largo el doble que de ancho. Llama $x$ al ancho.",
     "apartados": [
      {
       "pide": "Escribe el largo y el perímetro. Simplifica el perímetro.",
       "solucion": "Largo: $2x$. Perímetro: $6x$.",
       "pasos": [
        "Largo: $2x$.",
        "Perímetro: $x + 2x + x + 2x = 6x$."
       ]
      },
      {
       "pide": "Escribe el área (largo por ancho).",
       "solucion": "$2x^2$",
       "pasos": [
        "$x dot 2x = 2 dot x dot x = 2x^2$"
       ]
      },
      {
       "pide": "¿Cuánto miden el perímetro y el área si el ancho es $5$~cm?",
       "solucion": "Perímetro: $30$~cm. Área: $50$~cm².",
       "pasos": [
        "$6 dot 5 = 30$~cm.",
        "$2 dot 5^2 = 2 dot 25 = 50$~cm². Comprobación: el largo es $10$ y $10 dot 5 = 50$ ✓"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "reducir",
   "parte": "Álgebra",
   "titulo": "Reducir expresiones",
   "recuerda": [
    "Las $x$ con las $x$ y los números con los números: $2x + 5 + 4x - 1 = 6x + 4$",
    "Paréntesis: el número multiplica a todo lo de dentro. $3(x + 2) = 3x + 6$"
   ],
   "teoria": [
    {
     "idea": "Las $x$ se pueden sumar con las $x$, como si fueran cajas iguales: $3$ cajas y $2$ cajas son $5$ cajas.",
     "ejemplos": [
      {
       "enunciado": "$3x + 2x$",
       "pasos": [
        "$3x + 2x = 5x$"
       ]
      },
      {
       "enunciado": "$7a - 4a$",
       "pasos": [
        "$7a - 4a = 3a$"
       ]
      }
     ]
    },
    {
     "idea": "Las $x$ y los números sueltos *no* se pueden juntar: $3x + 2$ se queda así. Se juntan las $x$ con las $x$ y los números con los números.",
     "ejemplos": [
      {
       "enunciado": "$2x + 5 + 4x - 1$",
       "pasos": [
        "Las $x$: $2x + 4x = 6x$.",
        "Los números: $5 - 1 = 4$.",
        "Resultado: $6x + 4$."
       ]
      }
     ]
    },
    {
     "idea": "Para quitar un *paréntesis*, el número de fuera multiplica a *todo* lo de dentro.",
     "ejemplos": [
      {
       "enunciado": "$3(x + 2)$",
       "pasos": [
        "$3 dot x + 3 dot 2 = 3x + 6$"
       ]
      },
      {
       "enunciado": "$4(2x - 1) + x$",
       "pasos": [
        "$4 dot 2x - 4 dot 1 + x = 8x - 4 + x$",
        "Junto las $x$: $9x - 4$."
       ]
      }
     ]
    },
    {
     "idea": "Cuidado: $x dot x = x^2$, mientras que $x + x = 2x$.",
     "ejemplos": [
      {
       "enunciado": "Con $x = 5$",
       "pasos": [
        "$x dot x = 25 = 5^2$",
        "$x + x = 10 = 2 dot 5$"
       ]
      }
     ]
    },
    {
     "idea": "Para comprobar si dos expresiones son iguales, se cambia la $x$ por un número en las dos. Si dan distinto, seguro que no son iguales.",
     "ejemplos": [
      {
       "enunciado": "¿Es $5(x + 3)$ lo mismo que $5x + 3$?",
       "pasos": [
        "Con $x = 2$: $5 dot (2 + 3) = 25$ y $5 dot 2 + 3 = 13$.",
        "No son iguales: el $5$ tiene que multiplicar también al $3$. Lo correcto es $5x + 15$."
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Reduce:",
       "items": [
        {
         "q": "$4x + 3x$",
         "solucion": "$7x$",
         "pasos": []
        },
        {
         "q": "$9a - 5a$",
         "solucion": "$4a$",
         "pasos": []
        },
        {
         "q": "$x + x + x$",
         "solucion": "$3x$",
         "pasos": []
        },
        {
         "q": "$2x + 7 + 5x - 3$",
         "solucion": "$7x + 4$",
         "pasos": [
          "Las $x$: $2x + 5x = 7x$. Los números: $7 - 3 = 4$."
         ]
        },
        {
         "q": "$8 + y - 3y$",
         "solucion": "$8 - 2y$",
         "pasos": [
          "$y - 3y = -2y$; el $8$ se queda solo."
         ]
        },
        {
         "q": "$6x - 2 - x + 9$",
         "solucion": "$5x + 7$",
         "pasos": [
          "$6x - x = 5x$; $-2 + 9 = 7$."
         ]
        }
       ]
      },
      {
       "pide": "Quita los paréntesis y reduce:",
       "items": [
        {
         "q": "$2(x + 5)$",
         "solucion": "$2x + 10$",
         "pasos": [
          "$2 dot x + 2 dot 5$"
         ]
        },
        {
         "q": "$3(2x - 1)$",
         "solucion": "$6x - 3$",
         "pasos": [
          "$3 dot 2x - 3 dot 1$"
         ]
        },
        {
         "q": "$2(a - 3) + 4a$",
         "solucion": "$6a - 6$",
         "pasos": [
          "$2a - 6 + 4a$",
          "$6a - 6$"
         ]
        },
        {
         "q": "$3(x + 2) + 2x$",
         "solucion": "$5x + 6$",
         "pasos": [
          "$3x + 6 + 2x$",
          "$5x + 6$"
         ]
        }
       ]
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Cada igualdad tiene un error. Encuéntralo, corrígelo y comprueba con $x = 2$ que la tuya está bien:",
       "items": [
        {
         "q": "$5(x + 3) = 5x + 3$",
         "solucion": "$5(x + 3) = 5x + 15$",
         "pasos": [
          "El $5$ multiplica también al $3$.",
          "Con $x = 2$: $5 dot 5 = 25$ y $5 dot 2 + 15 = 25$ ✓"
         ]
        },
        {
         "q": "$2x + 3x = 5x^2$",
         "solucion": "$2x + 3x = 5x$",
         "pasos": [
          "Al sumar $x$ con $x$ salen $x$, no $x^2$: son $5$ cajas.",
          "Con $x = 2$: $4 + 6 = 10$ y $5 dot 2 = 10$ ✓"
         ]
        },
        {
         "q": "$4x + 1 = 5x$",
         "solucion": "$4x + 1$ no se puede reducir.",
         "pasos": [
          "$4x$ y $1$ no se juntan: unas son cajas y otro es un número suelto.",
          "Con $x = 2$: $4 dot 2 + 1 = 9$, pero $5 dot 2 = 10$."
         ]
        }
       ]
      },
      {
       "pide": "Busca las parejas de expresiones iguales. Una se queda sin pareja: ¿cuál? $3(x + 2)$, $2x$, $5x - x$, $3x + 6$, $x + x$, $4x$, $3x + 2$.",
       "solucion": "$3(x + 2)$ y $3x + 6$; $2x$ y $x + x$; $5x - x$ y $4x$. Se queda sola $3x + 2$.",
       "pasos": [
        "$3(x + 2) = 3x + 6$ (el $3$ multiplica a los dos).",
        "$x + x = 2x$ y $5x - x = 4x$.",
        "$3x + 2$ se parece a $3x + 6$, pero no es igual: con $x = 1$, una da $5$ y la otra $9$."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "balanza",
   "parte": "Álgebra",
   "titulo": "Ecuaciones con la balanza",
   "recuerda": [
    "Lo que quites de un platillo, quítalo también del otro.",
    "Después, reparte las bolitas entre las cajas."
   ],
   "teoria": [
    {
     "idea": "Una *ecuación* es como una balanza equilibrada: lo de la izquierda pesa lo mismo que lo de la derecha. Cada caja es la $x$, un peso que no conocemos; cada bolita pesa $1$.",
     "ejemplos": [
      {
       "enunciado": "Una caja y $3$ bolitas pesan lo mismo que $7$ bolitas.",
       "balanza": [
        1,
        3,
        0,
        7
       ],
       "pasos": [
        "La ecuación es $x + 3 = 7$.",
        "Quito $3$ bolitas de cada platillo y la balanza sigue equilibrada: $x = 4$.",
        "La caja pesa $4$."
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 1,
         "b": 3,
         "c": 0,
         "d": 7
        }
       }
      }
     ]
    },
    {
     "idea": "Si hay varias cajas iguales, se *reparten* las bolitas: un montón igual para cada caja.",
     "ejemplos": [
      {
       "enunciado": "$3$ cajas pesan lo mismo que $18$ bolitas.",
       "balanza": [
        3,
        0,
        0,
        18
       ],
       "pasos": [
        "La ecuación es $3x = 18$.",
        "Reparto $18$ bolitas en $3$ montones: $18 : 3 = 6$.",
        "Cada caja pesa $6$: $x = 6$."
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 3,
         "b": 0,
         "c": 0,
         "d": 18
        }
       }
      }
     ]
    },
    {
     "idea": "Si hay cajas y bolitas sueltas, primero se *quitan* las bolitas sueltas y después se *reparte*.",
     "ejemplos": [
      {
       "enunciado": "$2$ cajas y $3$ bolitas pesan lo mismo que $11$ bolitas.",
       "balanza": [
        2,
        3,
        0,
        11
       ],
       "pasos": [
        "La ecuación es $2x + 3 = 11$.",
        "Quito $3$ bolitas de cada lado: $2x = 8$.",
        "Reparto $8$ entre $2$ cajas: $x = 4$."
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 2,
         "b": 3,
         "c": 0,
         "d": 11
        }
       }
      }
     ]
    },
    {
     "idea": "Si hay cajas en los *dos* platillos, también se pueden quitar cajas: las mismas de cada lado.",
     "ejemplos": [
      {
       "enunciado": "$3$ cajas y $2$ bolitas pesan lo mismo que $1$ caja y $12$ bolitas.",
       "balanza": [
        3,
        2,
        1,
        12
       ],
       "pasos": [
        "La ecuación es $3x + 2 = x + 12$.",
        "Quito una caja de cada lado: $2x + 2 = 12$.",
        "Quito $2$ bolitas de cada lado: $2x = 10$.",
        "Reparto: $x = 5$."
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 3,
         "b": 2,
         "c": 1,
         "d": 12
        }
       }
      }
     ]
    },
    {
     "idea": "La balanza ayuda a entender, pero no sirve para todo: no se pueden dibujar pesos negativos. Por eso aprendemos a hacer lo mismo con números: *lo que se hace en un lado, se hace en el otro*.",
     "ejemplos": [
      {
       "enunciado": "$x + 8 = 3$",
       "pasos": [
        "No puedo quitar $8$ bolitas de un platillo que solo tiene $3$.",
        "Con números sí: resto $8$ en los dos lados, $x = 3 - 8 = -5$.",
        "Comprobación: $-5 + 8 = 3$ ✓"
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Escribe la ecuación de cada balanza y averigua cuánto pesa cada caja. Cada bolita pesa $1$.",
     "apartados": [
      {
       "pide": "",
       "items": [
        {
         "q": "",
         "balanza": [
          1,
          6,
          0,
          11
         ],
         "solucion": "$x + 6 = 11$; $x = 5$",
         "pasos": [
          "Quito $6$ bolitas de cada lado: $x = 5$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 1,
           "b": 6,
           "c": 0,
           "d": 11
          }
         }
        },
        {
         "q": "",
         "balanza": [
          4,
          0,
          0,
          12
         ],
         "solucion": "$4x = 12$; $x = 3$",
         "pasos": [
          "Reparto $12$ bolitas entre $4$ cajas: $12 : 4 = 3$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 4,
           "b": 0,
           "c": 0,
           "d": 12
          }
         }
        },
        {
         "q": "",
         "balanza": [
          2,
          5,
          0,
          17
         ],
         "solucion": "$2x + 5 = 17$; $x = 6$",
         "pasos": [
          "Quito $5$ bolitas de cada lado: $2x = 12$.",
          "Reparto: $x = 6$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 2,
           "b": 5,
           "c": 0,
           "d": 17
          }
         }
        },
        {
         "q": "",
         "balanza": [
          3,
          1,
          0,
          13
         ],
         "solucion": "$3x + 1 = 13$; $x = 4$",
         "pasos": [
          "Quito $1$ bolita de cada lado: $3x = 12$.",
          "Reparto: $x = 4$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 3,
           "b": 1,
           "c": 0,
           "d": 13
          }
         }
        },
        {
         "q": "",
         "balanza": [
          2,
          6,
          1,
          9
         ],
         "solucion": "$2x + 6 = x + 9$; $x = 3$",
         "pasos": [
          "Quito una caja de cada lado: $x + 6 = 9$.",
          "Quito $6$ bolitas de cada lado: $x = 3$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 2,
           "b": 6,
           "c": 1,
           "d": 9
          }
         }
        },
        {
         "q": "",
         "balanza": [
          4,
          1,
          1,
          10
         ],
         "solucion": "$4x + 1 = x + 10$; $x = 3$",
         "pasos": [
          "Quito una caja de cada lado: $3x + 1 = 10$.",
          "Quito $1$ bolita: $3x = 9$.",
          "Reparto: $x = 3$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 4,
           "b": 1,
           "c": 1,
           "d": 10
          }
         }
        }
       ]
      }
     ]
    },
    {
     "enunciado": "",
     "apartados": [
      {
       "pide": "Dibuja la balanza de cada ecuación y resuélvela:",
       "items": [
        {
         "q": "$x + 6 = 10$",
         "solucion": "$x = 4$",
         "pasos": [
          "Una caja y $6$ bolitas a un lado; $10$ bolitas al otro.",
          "Quito $6$ de cada lado: $x = 4$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 1,
           "b": 6,
           "c": 0,
           "d": 10
          }
         }
        },
        {
         "q": "$3x + 2 = 14$",
         "solucion": "$x = 4$",
         "pasos": [
          "Quito $2$ bolitas de cada lado: $3x = 12$.",
          "Reparto entre $3$: $x = 4$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 3,
           "b": 2,
           "c": 0,
           "d": 14
          }
         }
        },
        {
         "q": "$2x + 5 = x + 8$",
         "solucion": "$x = 3$",
         "pasos": [
          "Quito una caja de cada lado: $x + 5 = 8$.",
          "Quito $5$ bolitas: $x = 3$."
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 2,
           "b": 5,
           "c": 1,
           "d": 8
          }
         }
        }
       ]
      },
      {
       "pide": "¿Se puede dibujar la balanza de $x + 8 = 3$? ¿Por qué? Resuélvela con números.",
       "solucion": "No se puede dibujar; $x = -5$.",
       "pasos": [
        "Habría que quitar $8$ bolitas de un platillo que solo tiene $3$: la caja tendría que pesar menos que nada.",
        {
         "vertical": [
          "x + 8 = 3",
          "-8",
          "x = -5"
         ]
        },
        "Comprobación: $-5 + 8 = 3$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "x + 8 = 3"
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "ecuaciones",
   "parte": "Álgebra",
   "titulo": "Resolver ecuaciones",
   "recuerda": [
    "Lo que se hace en un lado, se hace en el otro.",
    "$2x + 3 = 11$: resto $3$, $2x = 8$; divido entre $2$, $x = 4$."
   ],
   "teoria": [
    {
     "idea": "Resolver una ecuación es dejar la $x$ *sola*. Se hace lo mismo en los dos lados, como en la balanza. Lo que *suma*, se *resta*; lo que *resta*, se *suma*.",
     "ejemplos": [
      {
       "enunciado": "$x + 5 = 12$",
       "pasos": [
        {
         "vertical": [
          "x + 5 = 12",
          "-5",
          "x = 7"
         ]
        },
        "Comprobación: $7 + 5 = 12$ ✓"
       ]
      },
      {
       "enunciado": "$x - 4 = 9$",
       "pasos": [
        {
         "vertical": [
          "x - 4 = 9",
          "+4",
          "x = 13"
         ]
        },
        "Comprobación: $13 - 4 = 9$ ✓"
       ]
      },
      {
       "enunciado": "$x + 9 = 4$",
       "pasos": [
        {
         "vertical": [
          "x + 9 = 4",
          "-9",
          "x = -5"
         ]
        },
        "La solución puede ser negativa. Comprobación: $-5 + 9 = 4$ ✓"
       ]
      }
     ]
    },
    {
     "idea": "Lo que *multiplica* a la $x$, *divide*; lo que *divide*, *multiplica*.",
     "ejemplos": [
      {
       "enunciado": "$3x = 21$",
       "pasos": [
        {
         "vertical": [
          "3x = 21",
          ": 3",
          "x = 7"
         ]
        },
        "Comprobación: $3 dot 7 = 21$ ✓"
       ]
      },
      {
       "enunciado": "$x/4 = 5$",
       "pasos": [
        {
         "vertical": [
          "x/4 = 5",
          "dot 4",
          "x = 20"
         ]
        },
        "Comprobación: $20 : 4 = 5$ ✓"
       ]
      }
     ]
    },
    {
     "idea": "Con *dos pasos*: primero se quitan los números sueltos (sumando o restando) y después lo que multiplica a la $x$ (dividiendo).",
     "ejemplos": [
      {
       "enunciado": "$2x + 3 = 11$",
       "pasos": [
        {
         "vertical": [
          "2x + 3 = 11",
          "-3",
          "2x = 8",
          ": 2",
          "x = 4"
         ]
        },
        "Comprobación: $2 dot 4 + 3 = 11$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 2,
         "b": 3,
         "c": 0,
         "d": 11
        }
       }
      },
      {
       "enunciado": "$5x - 4 = 21$",
       "pasos": [
        {
         "vertical": [
          "5x - 4 = 21",
          "+4",
          "5x = 25",
          ": 5",
          "x = 5"
         ]
        },
        "Comprobación: $5 dot 5 - 4 = 21$ ✓"
       ]
      }
     ]
    },
    {
     "idea": "Si hay $x$ en los *dos lados*, primero se pasan todas a un lado restando $x$ en los dos lados. Conviene quitarlas del lado que tiene menos.",
     "ejemplos": [
      {
       "enunciado": "$5x + 2 = 2x + 14$",
       "pasos": [
        "A la derecha hay menos $x$: resto $2x$ en los dos lados.",
        {
         "vertical": [
          "5x + 2 = 2x + 14",
          "-2x",
          "3x + 2 = 14",
          "-2",
          "3x = 12",
          ": 3",
          "x = 4"
         ]
        },
        "Comprobación: $5 dot 4 + 2 = 22$ y $2 dot 4 + 14 = 22$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 5,
         "b": 2,
         "c": 2,
         "d": 14
        }
       }
      },
      {
       "enunciado": "$x + 10 = 3x + 2$",
       "pasos": [
        "Ahora hay menos $x$ a la izquierda: resto $x$ en los dos lados.",
        {
         "vertical": [
          "x + 10 = 3x + 2",
          "-x",
          "10 = 2x + 2",
          "-2",
          "8 = 2x",
          ": 2",
          "4 = x"
         ]
        },
        "La $x$ puede quedar a la derecha: $x = 4$. Comprobación: $14 = 14$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 1,
         "b": 10,
         "c": 3,
         "d": 2
        }
       }
      }
     ]
    },
    {
     "idea": "Si hay *paréntesis*, primero se quitan (el número de fuera multiplica a todo lo de dentro) y se juntan las $x$.",
     "ejemplos": [
      {
       "enunciado": "$3(x + 2) = 18$",
       "pasos": [
        "Quito el paréntesis: $3x + 6 = 18$.",
        {
         "vertical": [
          "3x + 6 = 18",
          "-6",
          "3x = 12",
          ": 3",
          "x = 4"
         ]
        },
        "Comprobación: $3 dot (4 + 2) = 18$ ✓"
       ]
      },
      {
       "enunciado": "$2(x + 1) + x = 14$",
       "pasos": [
        "Quito el paréntesis y junto las $x$: $2x + 2 + x = 3x + 2$.",
        {
         "vertical": [
          "3x + 2 = 14",
          "-2",
          "3x = 12",
          ": 3",
          "x = 4"
         ]
        },
        "Comprobación: $2 dot 5 + 4 = 14$ ✓"
       ]
      }
     ]
    },
    {
     "idea": "*Comprueba siempre*: cambia la $x$ por la solución en la ecuación del principio. Si los dos lados dan lo mismo, está bien.",
     "ejemplos": [
      {
       "enunciado": "¿Es $x = 3$ la solución de $4x - 5 = 2x + 1$?",
       "pasos": [
        "Izquierda: $4 dot 3 - 5 = 7$. Derecha: $2 dot 3 + 1 = 7$.",
        "Dan lo mismo: sí es la solución."
       ]
      },
      {
       "enunciado": "¿Es $x = 2$ la solución de $4x - 5 = 2x + 1$?",
       "pasos": [
        "Izquierda: $4 dot 2 - 5 = 3$. Derecha: $2 dot 2 + 1 = 5$.",
        "Dan distinto: no es la solución."
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Resuelve y comprueba.",
     "apartados": [
      {
       "pide": "Un paso:",
       "items": [
        {
         "q": "$x + 8 = 15$",
         "solucion": "$x = 7$",
         "pasos": [
          {
           "vertical": [
            "x + 8 = 15",
            "-8",
            "x = 7"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 1,
           "b": 8,
           "c": 0,
           "d": 15
          }
         }
        },
        {
         "q": "$x - 5 = 11$",
         "solucion": "$x = 16$",
         "pasos": [
          {
           "vertical": [
            "x - 5 = 11",
            "+5",
            "x = 16"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "x - 5 = 11"
          }
         }
        },
        {
         "q": "$4x = 32$",
         "solucion": "$x = 8$",
         "pasos": [
          {
           "vertical": [
            "4x = 32",
            ": 4",
            "x = 8"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "4x = 32"
          }
         }
        },
        {
         "q": "$x/3 = 6$",
         "solucion": "$x = 18$",
         "pasos": [
          {
           "vertical": [
            "x/3 = 6",
            "dot 3",
            "x = 18"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "x/3 = 6"
          }
         }
        },
        {
         "q": "$20 = x + 12$",
         "solucion": "$x = 8$",
         "pasos": [
          {
           "vertical": [
            "20 = x + 12",
            "-12",
            "8 = x"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 0,
           "b": 20,
           "c": 1,
           "d": 12
          }
         }
        },
        {
         "q": "$x + 7 = 3$",
         "solucion": "$x = -4$",
         "pasos": [
          {
           "vertical": [
            "x + 7 = 3",
            "-7",
            "x = -4"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "x + 7 = 3"
          }
         }
        }
       ]
      },
      {
       "pide": "Dos pasos:",
       "items": [
        {
         "q": "$3x + 2 = 17$",
         "solucion": "$x = 5$",
         "pasos": [
          {
           "vertical": [
            "3x + 2 = 17",
            "-2",
            "3x = 15",
            ": 3",
            "x = 5"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 3,
           "b": 2,
           "c": 0,
           "d": 17
          }
         }
        },
        {
         "q": "$4x - 1 = 23$",
         "solucion": "$x = 6$",
         "pasos": [
          {
           "vertical": [
            "4x - 1 = 23",
            "+1",
            "4x = 24",
            ": 4",
            "x = 6"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "4x - 1 = 23"
          }
         }
        },
        {
         "q": "$2x + 9 = 19$",
         "solucion": "$x = 5$",
         "pasos": [
          {
           "vertical": [
            "2x + 9 = 19",
            "-9",
            "2x = 10",
            ": 2",
            "x = 5"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 2,
           "b": 9,
           "c": 0,
           "d": 19
          }
         }
        },
        {
         "q": "$6x - 5 = 13$",
         "solucion": "$x = 3$",
         "pasos": [
          {
           "vertical": [
            "6x - 5 = 13",
            "+5",
            "6x = 18",
            ": 6",
            "x = 3"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "6x - 5 = 13"
          }
         }
        },
        {
         "q": "$15 = 2x + 5$",
         "solucion": "$x = 5$",
         "pasos": [
          {
           "vertical": [
            "15 = 2x + 5",
            "-5",
            "10 = 2x",
            ": 2",
            "5 = x"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 0,
           "b": 15,
           "c": 2,
           "d": 5
          }
         }
        },
        {
         "q": "$x/2 + 1 = 6$",
         "solucion": "$x = 10$",
         "pasos": [
          {
           "vertical": [
            "x/2 + 1 = 6",
            "-1",
            "x/2 = 5",
            "dot 2",
            "x = 10"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "x/2 + 1 = 6"
          }
         }
        }
       ]
      }
     ]
    },
    {
     "enunciado": "Resuelve y comprueba.",
     "apartados": [
      {
       "pide": "La $x$ en los dos lados:",
       "items": [
        {
         "q": "$6x = 2x + 20$",
         "solucion": "$x = 5$",
         "pasos": [
          {
           "vertical": [
            "6x = 2x + 20",
            "-2x",
            "4x = 20",
            ": 4",
            "x = 5"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 6,
           "b": 0,
           "c": 2,
           "d": 20
          }
         }
        },
        {
         "q": "$5x + 3 = 2x + 15$",
         "solucion": "$x = 4$",
         "pasos": [
          {
           "vertical": [
            "5x + 3 = 2x + 15",
            "-2x",
            "3x + 3 = 15",
            "-3",
            "3x = 12",
            ": 3",
            "x = 4"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 5,
           "b": 3,
           "c": 2,
           "d": 15
          }
         }
        },
        {
         "q": "$7x - 2 = 3x + 10$",
         "solucion": "$x = 3$",
         "pasos": [
          {
           "vertical": [
            "7x - 2 = 3x + 10",
            "-3x",
            "4x - 2 = 10",
            "+2",
            "4x = 12",
            ": 4",
            "x = 3"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "7x - 2 = 3x + 10"
          }
         }
        },
        {
         "q": "$4x + 9 = 6x + 1$",
         "solucion": "$x = 4$",
         "pasos": [
          "Hay menos $x$ a la izquierda: resto $4x$.",
          {
           "vertical": [
            "4x + 9 = 6x + 1",
            "-4x",
            "9 = 2x + 1",
            "-1",
            "8 = 2x",
            ": 2",
            "4 = x"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 4,
           "b": 9,
           "c": 6,
           "d": 1
          }
         }
        },
        {
         "q": "$x + 11 = 3x - 1$",
         "solucion": "$x = 6$",
         "pasos": [
          {
           "vertical": [
            "x + 11 = 3x - 1",
            "-x",
            "11 = 2x - 1",
            "+1",
            "12 = 2x",
            ": 2",
            "6 = x"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "x + 11 = 3x - 1"
          }
         }
        }
       ]
      },
      {
       "pide": "Con paréntesis:",
       "items": [
        {
         "q": "$2(x + 4) = 18$",
         "solucion": "$x = 5$",
         "pasos": [
          "Quito el paréntesis: $2x + 8 = 18$.",
          {
           "vertical": [
            "2x + 8 = 18",
            "-8",
            "2x = 10",
            ": 2",
            "x = 5"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 2,
           "b": 8,
           "c": 0,
           "d": 18
          }
         }
        },
        {
         "q": "$3(x - 2) = 12$",
         "solucion": "$x = 6$",
         "pasos": [
          "Quito el paréntesis: $3x - 6 = 12$.",
          {
           "vertical": [
            "3x - 6 = 12",
            "+6",
            "3x = 18",
            ": 3",
            "x = 6"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "3(x - 2) = 12"
          }
         }
        },
        {
         "q": "$4(x + 1) = 2x + 12$",
         "solucion": "$x = 4$",
         "pasos": [
          "Quito el paréntesis: $4x + 4 = 2x + 12$.",
          {
           "vertical": [
            "4x + 4 = 2x + 12",
            "-2x",
            "2x + 4 = 12",
            "-4",
            "2x = 8",
            ": 2",
            "x = 4"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "balanza",
          "datos": {
           "a": 4,
           "b": 4,
           "c": 2,
           "d": 12
          }
         }
        },
        {
         "q": "$2(3x - 1) = 4x + 6$",
         "solucion": "$x = 4$",
         "pasos": [
          "Quito el paréntesis: $6x - 2 = 4x + 6$.",
          {
           "vertical": [
            "6x - 2 = 4x + 6",
            "-4x",
            "2x - 2 = 6",
            "+2",
            "2x = 8",
            ": 2",
            "x = 4"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "2(3x - 1) = 4x + 6"
          }
         }
        },
        {
         "q": "$3(x + 1) = 2(x + 4)$",
         "solucion": "$x = 5$",
         "pasos": [
          "Quito los dos paréntesis: $3x + 3 = 2x + 8$.",
          {
           "vertical": [
            "3x + 3 = 2x + 8",
            "-2x",
            "x + 3 = 8",
            "-3",
            "x = 5"
           ]
          }
         ],
         "ver": {
          "pagina": "ecuaciones.html",
          "modo": "resolver",
          "datos": {
           "ecuacion": "3(x + 1) = 2(x + 4)"
          }
         }
        }
       ]
      }
     ]
    },
    {
     "enunciado": "Cada resolución tiene un error. Comprueba la solución, encuentra el error y resuelve bien la ecuación.",
     "apartados": [
      {
       "pide": "Rubén resuelve $3x + 4 = 19$ así: $3x = 23$, y por tanto $x = 23/3$.",
       "solucion": "Ha sumado $4$ en vez de restarlo. La solución es $x = 5$.",
       "pasos": [
        "Para quitar el $+4$ hay que *restar* $4$ en los dos lados: $19 - 4 = 15$, no $23$.",
        {
         "vertical": [
          "3x + 4 = 19",
          "-4",
          "3x = 15",
          ": 3",
          "x = 5"
         ]
        },
        "Comprobación: $3 dot 5 + 4 = 19$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 3,
         "b": 4,
         "c": 0,
         "d": 19
        }
       }
      },
      {
       "pide": "Nerea resuelve $2(x + 3) = 14$ así: $2x + 3 = 14$, $2x = 11$…",
       "solucion": "El $2$ no ha multiplicado al $3$. La solución es $x = 4$.",
       "pasos": [
        "Al quitar el paréntesis, el $2$ multiplica a todo: $2x + 6 = 14$.",
        {
         "vertical": [
          "2x + 6 = 14",
          "-6",
          "2x = 8",
          ": 2",
          "x = 4"
         ]
        },
        "Comprobación: $2 dot (4 + 3) = 14$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 2,
         "b": 6,
         "c": 0,
         "d": 14
        }
       }
      },
      {
       "pide": "Leo resuelve $5x = 2x + 9$ así: $7x = 9$…",
       "solucion": "Ha sumado $2x$ en vez de restarlo. La solución es $x = 3$.",
       "pasos": [
        "Para quitar el $2x$ de la derecha hay que *restar* $2x$ en los dos lados: $5x - 2x = 3x$.",
        {
         "vertical": [
          "5x = 2x + 9",
          "-2x",
          "3x = 9",
          ": 3",
          "x = 3"
         ]
        },
        "Comprobación: $5 dot 3 = 15$ y $2 dot 3 + 9 = 15$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 5,
         "b": 0,
         "c": 2,
         "d": 9
        }
       }
      }
     ]
    }
   ]
  },
  {
   "id": "problemas",
   "parte": "Álgebra",
   "titulo": "Problemas con ecuaciones",
   "recuerda": [
    "1) ¿Qué es la $x$?",
    "2) Escribe lo demás con la $x$.",
    "3) Escribe la ecuación.",
    "4) Resuélvela y comprueba en el enunciado."
   ],
   "teoria": [
    {
     "idea": "Para resolver un problema con una ecuación hay cuatro pasos: *1)* decide qué es la $x$; *2)* escribe las demás cantidades con la $x$; *3)* escribe la ecuación; *4)* resuélvela y comprueba la solución en el enunciado.",
     "ejemplos": [
      {
       "enunciado": "Pienso un número, lo multiplico por $3$ y le sumo $4$: me da $25$. ¿Qué número he pensado?",
       "pasos": [
        "La $x$ es el número que pienso.",
        "Lo multiplico por $3$: $3x$. Le sumo $4$: $3x + 4$.",
        "La ecuación: $3x + 4 = 25$.",
        {
         "vertical": [
          "3x + 4 = 25",
          "-4",
          "3x = 21",
          ": 3",
          "x = 7"
         ]
        },
        "Comprobación: $7 dot 3 = 21$ y $21 + 4 = 25$ ✓"
       ]
      }
     ]
    },
    {
     "idea": "Cuando hay *dos cantidades*, la $x$ es la más pequeña (o la que se compara con la otra), y la otra se escribe con la $x$.",
     "ejemplos": [
      {
       "enunciado": "Entre Ana y Luis tienen $30$ cromos. Luis tiene $6$ más que Ana. ¿Cuántos tiene cada uno?",
       "pasos": [
        "$x$ = cromos de Ana. Luis tiene $6$ más: $x + 6$.",
        "Entre los dos: $x + (x + 6) = 30$, es decir, $2x + 6 = 30$.",
        {
         "vertical": [
          "2x + 6 = 30",
          "-6",
          "2x = 24",
          ": 2",
          "x = 12"
         ]
        },
        "Ana tiene $12$ cromos y Luis, $18$. Comprobación: $12 + 18 = 30$ ✓ y $18$ es $6$ más que $12$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "barras",
        "datos": {
         "m": 1,
         "k": 6,
         "total": 30,
         "n1": "Ana",
         "n2": "Luis"
        }
       }
      },
      {
       "enunciado": "Marta tiene el triple de dinero que su hermano. Entre los dos tienen $48$~€. ¿Cuánto tiene cada uno?",
       "pasos": [
        "$x$ = dinero del hermano. Marta: $3x$.",
        "Entre los dos: $x + 3x = 48$, es decir, $4x = 48$.",
        {
         "vertical": [
          "4x = 48",
          ": 4",
          "x = 12"
         ]
        },
        "El hermano tiene $12$~€ y Marta, $36$~€. Comprobación: $12 + 36 = 48$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "barras",
        "datos": {
         "m": 3,
         "k": 0,
         "total": 48,
         "n1": "El hermano",
         "n2": "Marta"
        }
       }
      }
     ]
    },
    {
     "idea": "A veces la ecuación sale con la $x$ en los *dos lados*: pasa cuando se comparan dos cosas que cambian.",
     "ejemplos": [
      {
       "enunciado": "Pablo tiene $50$~€ y ahorra $5$~€ a la semana. Lucía tiene $20$~€ y ahorra $8$~€ a la semana. ¿Dentro de cuántas semanas tendrán lo mismo?",
       "pasos": [
        "$x$ = semanas. Pablo tendrá $50 + 5x$ y Lucía, $20 + 8x$.",
        "Tienen lo mismo cuando $50 + 5x = 20 + 8x$.",
        {
         "vertical": [
          "50 + 5x = 20 + 8x",
          "-5x",
          "50 = 20 + 3x",
          "-20",
          "30 = 3x",
          ": 3",
          "10 = x"
         ]
        },
        "Dentro de $10$ semanas. Comprobación: Pablo, $50 + 50 = 100$~€; Lucía, $20 + 80 = 100$~€ ✓"
       ]
      }
     ]
    }
   ],
   "ejercicios": [
    {
     "enunciado": "Escribe la ecuación, resuélvela y comprueba la solución.",
     "apartados": [
      {
       "pide": "Pienso un número, le sumo $12$ y me da $30$.",
       "solucion": "$x + 12 = 30$; $x = 18$",
       "pasos": [
        {
         "vertical": [
          "x + 12 = 30",
          "-12",
          "x = 18"
         ]
        },
        "Comprobación: $18 + 12 = 30$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "x + 12 = 30"
        }
       }
      },
      {
       "pide": "El doble de un número, menos $5$, es $27$.",
       "solucion": "$2x - 5 = 27$; $x = 16$",
       "pasos": [
        {
         "vertical": [
          "2x - 5 = 27",
          "+5",
          "2x = 32",
          ": 2",
          "x = 16"
         ]
        },
        "Comprobación: $2 dot 16 - 5 = 27$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "2x - 5 = 27"
        }
       }
      },
      {
       "pide": "La mitad de un número, más $6$, es $10$.",
       "solucion": "$x/2 + 6 = 10$; $x = 8$",
       "pasos": [
        {
         "vertical": [
          "x/2 + 6 = 10",
          "-6",
          "x/2 = 4",
          "dot 2",
          "x = 8"
         ]
        },
        "Comprobación: $8 : 2 + 6 = 10$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "x/2 + 6 = 10"
        }
       }
      },
      {
       "pide": "Si al triple de un número le resto $4$, me sale lo mismo que si al número le sumo $10$.",
       "solucion": "$3x - 4 = x + 10$; $x = 7$",
       "pasos": [
        {
         "vertical": [
          "3x - 4 = x + 10",
          "-x",
          "2x - 4 = 10",
          "+4",
          "2x = 14",
          ": 2",
          "x = 7"
         ]
        },
        "Comprobación: $3 dot 7 - 4 = 17$ y $7 + 10 = 17$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "3x - 4 = x + 10"
        }
       }
      }
     ]
    },
    {
     "enunciado": "Resuelve con una ecuación.",
     "apartados": [
      {
       "pide": "Compro $4$ cuadernos iguales y una carpeta de $3$~€, y pago $15$~€. ¿Cuánto cuesta cada cuaderno?",
       "solucion": "$3$~€ cada cuaderno.",
       "pasos": [
        "$x$ = precio de un cuaderno. Ecuación: $4x + 3 = 15$.",
        {
         "vertical": [
          "4x + 3 = 15",
          "-3",
          "4x = 12",
          ": 4",
          "x = 3"
         ]
        },
        "Comprobación: $4 dot 3 + 3 = 15$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 4,
         "b": 3,
         "c": 0,
         "d": 15
        }
       }
      },
      {
       "pide": "La entrada a un museo cuesta $6$~€ por persona, y la guía, $10$~€ por grupo. Un grupo ha pagado $70$~€ en total. ¿Cuántas personas son?",
       "solucion": "$10$ personas.",
       "pasos": [
        "$x$ = personas. Ecuación: $6x + 10 = 70$.",
        {
         "vertical": [
          "6x + 10 = 70",
          "-10",
          "6x = 60",
          ": 6",
          "x = 10"
         ]
        },
        "Comprobación: $6 dot 10 + 10 = 70$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "6x + 10 = 70"
        }
       }
      },
      {
       "pide": "En un concierto, la entrada de adulto cuesta $5$~€ más que la infantil. Una familia compra $2$ entradas de adulto y $3$ infantiles y paga $40$~€. ¿Cuánto cuesta cada entrada?",
       "solucion": "Infantil, $6$~€; adulto, $11$~€.",
       "pasos": [
        "$x$ = precio de la entrada infantil. La de adulto: $x + 5$.",
        "Ecuación: $2(x + 5) + 3x = 40$. Quito el paréntesis y junto: $5x + 10 = 40$.",
        {
         "vertical": [
          "5x + 10 = 40",
          "-10",
          "5x = 30",
          ": 5",
          "x = 6"
         ]
        },
        "Infantil, $6$~€; adulto, $11$~€. Comprobación: $2 dot 11 + 3 dot 6 = 22 + 18 = 40$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "2(x + 5) + 3x = 40"
        }
       }
      }
     ]
    },
    {
     "enunciado": "Resuelve con una ecuación.",
     "apartados": [
      {
       "pide": "Entre Iker y Noa tienen $40$ canicas. Noa tiene $8$ más que Iker. ¿Cuántas tiene cada uno?",
       "solucion": "Iker, $16$; Noa, $24$.",
       "pasos": [
        "$x$ = canicas de Iker; Noa: $x + 8$.",
        "Ecuación: $x + (x + 8) = 40$, es decir, $2x + 8 = 40$.",
        {
         "vertical": [
          "2x + 8 = 40",
          "-8",
          "2x = 32",
          ": 2",
          "x = 16"
         ]
        },
        "Comprobación: $16 + 24 = 40$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "barras",
        "datos": {
         "m": 1,
         "k": 8,
         "total": 40,
         "n1": "Iker",
         "n2": "Noa"
        }
       }
      },
      {
       "pide": "Un padre tiene el triple de edad que su hijo, y entre los dos suman $52$ años. ¿Qué edad tiene cada uno?",
       "solucion": "El hijo, $13$ años; el padre, $39$.",
       "pasos": [
        "$x$ = edad del hijo; padre: $3x$.",
        "Ecuación: $x + 3x = 52$, es decir, $4x = 52$.",
        {
         "vertical": [
          "4x = 52",
          ": 4",
          "x = 13"
         ]
        },
        "Comprobación: $13 + 39 = 52$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "barras",
        "datos": {
         "m": 3,
         "k": 0,
         "total": 52,
         "n1": "El hijo",
         "n2": "El padre"
        }
       }
      },
      {
       "pide": "Dos números consecutivos suman $45$. ¿Cuáles son?",
       "solucion": "$22$ y $23$.",
       "pasos": [
        "Consecutivos: uno detrás del otro, $x$ y $x + 1$.",
        "Ecuación: $x + (x + 1) = 45$, es decir, $2x + 1 = 45$.",
        {
         "vertical": [
          "2x + 1 = 45",
          "-1",
          "2x = 44",
          ": 2",
          "x = 22"
         ]
        },
        "Comprobación: $22 + 23 = 45$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "barras",
        "datos": {
         "m": 1,
         "k": 1,
         "total": 45,
         "n1": "El primero",
         "n2": "El siguiente"
        }
       }
      },
      {
       "pide": "El largo de un rectángulo mide $5$~cm más que el ancho, y el perímetro es de $50$~cm. ¿Cuánto mide cada lado?",
       "solucion": "Ancho, $10$~cm; largo, $15$~cm.",
       "pasos": [
        "$x$ = ancho; largo: $x + 5$.",
        "Perímetro: $x + (x + 5) + x + (x + 5) = 4x + 10$. Ecuación: $4x + 10 = 50$.",
        {
         "vertical": [
          "4x + 10 = 50",
          "-10",
          "4x = 40",
          ": 4",
          "x = 10"
         ]
        },
        "Comprobación: $10 + 15 + 10 + 15 = 50$ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "x + (x + 5) + x + (x + 5) = 50"
        }
       }
      }
     ]
    },
    {
     "enunciado": "Resuelve con una ecuación.",
     "apartados": [
      {
       "pide": "Carla tiene $60$~€ y gasta $4$~€ cada semana. Diego tiene $12$~€ y ahorra $4$~€ cada semana. ¿Dentro de cuántas semanas tendrán lo mismo? ¿Cuánto tendrá cada uno?",
       "solucion": "Dentro de $6$ semanas, con $36$~€ cada uno.",
       "pasos": [
        "$x$ = semanas. Carla: $60 - 4x$. Diego: $12 + 4x$.",
        "Ecuación: $60 - 4x = 12 + 4x$.",
        {
         "vertical": [
          "60 - 4x = 12 + 4x",
          "+4x",
          "60 = 12 + 8x",
          "-12",
          "48 = 8x",
          ": 8",
          "6 = x"
         ]
        },
        "Comprobación: Carla, $60 - 24 = 36$~€; Diego, $12 + 24 = 36$~€ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "60 - 4x = 12 + 4x"
        }
       }
      },
      {
       "pide": "Una empresa de mudanzas cobra $30$~€ fijos y $2$~€ por kilómetro. Otra no cobra nada fijo, pero cobra $5$~€ por kilómetro. ¿Para cuántos kilómetros cuestan lo mismo?",
       "solucion": "Para $10$~km.",
       "pasos": [
        "$x$ = kilómetros. Primera: $30 + 2x$. Segunda: $5x$.",
        "Ecuación: $30 + 2x = 5x$.",
        {
         "vertical": [
          "30 + 2x = 5x",
          "-2x",
          "30 = 3x",
          ": 3",
          "10 = x"
         ]
        },
        "Comprobación: $30 + 20 = 50$~€ y $5 dot 10 = 50$~€ ✓"
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "resolver",
        "datos": {
         "ecuacion": "30 + 2x = 5x"
        }
       }
      },
      {
       "pide": "Inventa un problema que se resuelva con la ecuación $2x + 3 = 15$ y resuélvelo.",
       "solucion": "Respuesta libre; la solución es $x = 6$.",
       "pasos": [
        "Por ejemplo: «Compro $2$ libretas iguales y un lápiz de $3$~€, y pago $15$~€. ¿Cuánto cuesta cada libreta?».",
        {
         "vertical": [
          "2x + 3 = 15",
          "-3",
          "2x = 12",
          ": 2",
          "x = 6"
         ]
        },
        "Cada libreta cuesta $6$~€."
       ],
       "ver": {
        "pagina": "ecuaciones.html",
        "modo": "balanza",
        "datos": {
         "a": 2,
         "b": 3,
         "c": 0,
         "d": 15
        }
       }
      }
     ]
    }
   ]
  }
 ]
};
