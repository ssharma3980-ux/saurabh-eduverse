/* Saurabh Eduverse app code, moved out of index.html for speed (cached, parsed off the main thread). Edit here; index.html loads it at the same place. */

const LOGO_ICON='app/icons/logo-icon.jpg';
const LOGO_FULL='app/icons/logo-full.jpg';
const LOGO_FAV='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAgAElEQVRoBT3BB5he5Xku6ud9v2+tv03XaNR7L0gghIQwTVTRO6a44hbbsRPn8nZ2kn3lyjk52dneO3Ecl+0Y29jYYBuM6SAQBgQChLoAoYY0kmY00mhG02f+stb63ucM2ec69y069VIRiEIEpApEfCAU9KIqqgwqAJQQCigCyjgFhOohkbpInAICBITULMAIGkhAKBhHAhAQACEAAmggwf8PQBAgAI4DCUAIAY0EDSRAAARoEBjHCcVNvQyiogYB6EWcaIAQ4gUCCYACCnWiAlH1cVQoxfWNhcbm0oTWfFNDVFeK8kURMFhSqaRjY9Xh4fJAf6W/vzo4GNKamSEEGKGgEghiAQRBjOPHAJImJgBJgCANIEAhwHEGEiAAkhjHj4mfdjkgEgWB0CKoA0QEEB+XSkSFwcTHcV1jXduUxmmz6ye05YulkFZrY+Xq8Nny0Jk0qaTVKmmi6qNCrtRUbG7LN03IFQoI6eDpUz3tR8bOdGeVCmGEARQDLBCEgARI8GMAQYIEQII00ABinBE0kMR/IgGCFD/jMhnnDCKkE3FkJM43z5w17xMXQ2hJUJ/TfJzWRsf6zgx3Hhs93Tl2tjsrD1tSQzCFAsJxICFQEedcHOcamuqmTJ+4YFnzzIVG6T58sPfwwbRaAQVmAEEaCEIA0mAkDDCSIMGPgQQNoBDgOCNBgZCgkRQ/4zKIQERURJSMCTdh3qyFF607/MamMFZ2sauVy5XB/nRkEGlVVQkQMCOMoAoECggIAww0AYUEhOKh3hUa2paeN+eSq8Xnjr7z5tCpk7BAM0BoBI0EQMBgATQDMY4BZqSABhpAJfgxM4qAgJEUP/NyQIBIREWFiKJS3bk3bTi65aWe93dBIMxogRBABCKioh7qIWokLNAySAACQMBAEYpQCaEqQIhAXdzQMm31ZTNWrju+Z0/fiY9IE1VAGMxCBgsMBgQwgAbCSICg0QgSDEIIaKQZKRBwnPiZl0NVLC8i8EHETVlx7qQ5s3f+8sdIykESoYECKMUBCggEHxPBOOeERkvBABAfE1AgCqiAZAZ1EIV6Ud80c8G0VZd1tx/N0lqUzzmnSaWaViqhVrOQMhgQwAADCYBkAAMMoMEIEKSRBhAUUqJZ6yEqzImKOMLrkutvHelqb9/4tJKZ1AAoHAxmAT4v4iAgMzDADEIIBABBQigAKQb1gKoZBAZCY6hX7zTKRQ3N9dPnLl67buUn1uaLdV3tR3a+9npPe0dWKYc0ZZaSEJJioJEGy2AASSNogJESzChQUqJZV4gIEIs68SrOLb/jnt4DOzs2Pet8LrUKSDGqxgAMRhKqogoIsoxMAcM4UYgXo8AohHrCCwk1iKoric9rIedzxbih+cKbrl5z7fr33905Mlybv3JZQ2P9xocfO3nwSFYeC1nKNMPHSAbSYAYaGMBAMxoJkKBRQYlmXimi4jy8h/PqZMGV14glH/zmf6s4g1iowUxIOBUoQZhRIOJgJAEBaFCFYJwAEIE4igIUIdSL5sXlNJfPNU5cceXl19x1/bO/euzoB8cANEyecOnN10ydPvmJB3/X19ERamPMMgsmRiPAABhgsEAEWqAZjeA4wCjR7KtFVLyD94ATleZZsxZdetnOX/2w3HlSfcE0sawKEEIAYgIIQUCECgghgkwEVIE6QDFOFE4gCjhIDFFxsS80tS2ad/93vrbnzXe2vfB6dWgYyKJSQ/PMebd/6d6eM2dfe/zpymB/qNYsTWEGEiCNECMDzMjAYDQDgxlplHjuNRCvTuCU9KLexX722vPrGuv2PvpwMjgoyAQZxSgmDJFZLMh7X5fP5bxTsWBpOclGa1ZGnLo81Ys4iIMTisI8RMWZyxVzDVMvv/fWWcsX/OH7Dw2dPGm1UZEgzudaps674IKbH7jj+Yf/0P7e/myszDQFM/4fZqSBBgsMgSGjGRlo4yDx/OsAp0JRpUTQWJyLStHs1efXl/LvP/7gZF9bMKX1TFdHLKG1lJ/e0tDWVNdYXyjG3hEh1GqBgxWerRVfO9xzuHfUooLGkaiHcxA1E6GJmiuUJs5Z8Km//uYrjz+5f8uuZHgAoQam4rzm6xqmzbrhi/eoz734qyfLA4PIUhAEIQQCLViSWlqzNGEICBkZCKNR4vnXCZw4QB3oxXnRnHjnvZu3cknv7j/+y1euWjut5fT+Q65Wq4u0Pu99rOIBhWQWUlRSt6u97832scf2nByUutKUyW2zpxYaGkLQWrkyMjBSGxnL0qC5wtobLl2y5vzf/69/Hz51OiuXaQEmoqr5fNzYPHfNBbd88dNPPfjbnhPdDEkUR8WGUrGxzkc+q1YHurqHe3qTsZGQVBkCLaNlJCU3fwNExTlqJHDOC1iEOucsx9ELpw8/9Ld38cTBOEm9URhUEUDiYwJBcEMV98KOEw+9e2LXoLYtWXXzVx9onj4pq5XVxVFUIjnSc/Lk8VNdHWfW3bR+37adO559pTrYb9UxBgFVVDUf+7pSw9Rpd/7550aGR7o7z8yYN2VC2zQf57OsHLJa7GLP+O3nNu589fXKyBCTxNKMlpEmuQUbICrOE3lx6n0KlCCRQ9X17/uPv7v3qhmQ3i5POpgIBQikERBEIhn9e0cHn9h26te7u8bqp9z6V98uNNa/8czG6mhZRKN8qb6pYcqsKbOXL5q2cHZzW/Pu17Zse/H10x91JGPDIUkB1SiKCrm61sb5q5auv/OWCdOmnmjvPr7/yKkjHQM9fbVyJWSpj9zM+bOuvOmaR/71RycPHMgqZUtTWqAFyS28DqLQGJITVecy8ZGYs3Lfooazz3z/Lwude+PKiFMxBAG8CIBAqogAlQSbdnc/tOXk66dquanTv/y9f3nzmY0Ht+3PqhVmNQDq1OWiQnPx8ntunr/i3N4TpydNmXbqWPuOVzd3HWkPgaWmhiUXnLfqknWaj093ds0/99wXfv37Ewc603LVsmC1GkkXu0JT6e6vfOr9rTu3P/diVq5YltIyWpD8wuupTjSC5kS8qqmHIyvdh79+y4q/v/9CO/Z+bCagkSLwIgYzCjFO+wZrL+zsfXBLxwejrjRl0pf+9Z/fefH1DzbvSSujTCpiCYSaL5TaJt717a8eO9C559W3G5rrV168atGqc86cPt3T2bnk/NUWbPcbWw/tPgBxt33980c+eH/ny9vT8lhIy8gymGouKrU23vX1z+zfuvPdZ19Jx0YYMlqgZZJfdCNE4SLRWMWLQhRqKXs+fOx/fHFt84AMdvuA/8PJOAQJABhUxB3tHPnT+2d/vb1z31gcN7Xc+Td/2d9fefPxF5LBAauNwgxirlRsnT3z0//tb5752e9OHjwqglwpOu+yVdd+7p4ocgOnep/5xW9OHOqqjdR8rnj5PTc0TW599idPJSODsDEwMFPJFSbMnHLftx54+dePHXznvVAZspCaBViQ3MIbIU6dF43EeXHqBGF0YMXE6u//n8+WurZHWapQAY2mIgahmIrRnFi0e/+p908M/+no4MvHRq2hdfUt162+7qbH/vXHAyc6LKnSAKUv5uauWnnL177+yHd/NHx2sKWt9ZIbrp5zzqL33nnn5EdHVl68bursWTs3v7Pr1a1ZxqUXn7fmuit/+88/L/cPWjYKZDDnC3VLLlpx+W03PvJP/9bX0RWSCrMKQzAzyS++CXSiTtWLj8U7lSw7c+C737j+3vOa3anDHg50JggiFXPDqTmE1hw8U9C/tev4sdOVPis990HnvhHfuGjx/X//N1uefWnf5q3p6BBDgDpfyK++fsN5V1363EOPzlu6dN0Vl3Yd7XzrxVfPHO/I0ixfl59/3rJLbrg2q9befPm1oGHDZ+9+8ge/6Tl6KqRVMIj3+Yb62/7s3sGe/k2/fqo2PMCsZlmNITMzyS++BeJEnWoEl3New1jPrLjnxR99o657p1YrAfWDiR4+1ffB8Z73jnWfPDuSU964Zsmta+fWubD57UM9A1JFvqcmz+zr6vCNF37ytsVr1j7xbz8dOn3G0gpEo2LjdV/8wrSFE5PM6hsa33p24+Gd+6rD5ZAEwtSLz8UNkyavvuLiFZ+4oP3Ih3OXLdz4qxeO7NofalXSXBzPO2/JDZ+65fF//+XJA8ez6iitxqzGEGgm+SW3wkWqTtWLeq+o9B5b1qo//svr5kTd1SQ89ubhp949cvRsZSTRFJF3UdGyYjZ81TmTv3rdmvaPuoeGkZhUIccq7g9Hz8qkaff8178+tGvvO0+/ltVGRF2xeeJd3/rSogsWb9+8feemzZYmoVYbGRhJyjXLgjqUmpsLjU3UqHlK2/o7r5m7aPqLj7yw65VtSblMSF1L0+1fuavj0JE3/rCxNlyxNCGrCDXLAknJL7ld1IlzzntJU2aVZORsGB04dzL+7tPrM4m+9u9PlJsWlCbOyEVKZkwqpcrowlKhjmPzW6O2QoGpZYEBGNX4pZMD+/o5f926G7/wmT8++Oipw8eiQn7t9Zddfd9N7256/a3ntpfqG+775v1xQXq7e7b9aUvnwWPnXXrpuRcuLzXVH/yw8+VHny01N9z6pduaWhpffOSpo++fAHHhhnULli147AcPD3Z1h0rFQmCokqmFDEbJL75DnLjIWXUkHe6fvnxtfWtzbaC35+CuFozWNTZWZq+ZtvamyuBA9eS+qBjXTZmaDvV9+MRvmuNiFMWRIo80VhYiVyzEPfR7Okai5smX33/rgtXnvvjIH5ZeuGrlxWvyxfyT//HIYE/aOnnyvd+8vdCYF8GZzjMHdu27eMNlUc6D+HDH/jde2HW6/cjFt16x8qKVSWKbn34NsEtvvOT5X/zh2N6D6VglpAlCwpDQMrMUpOSX3C6qPheno92FuvpVd33j5L7dZz/YUhs8HYVaNU1XPPB35dDWvWdH355nREcWXLFh1jnnvvvQj1qDAEJAmFlIsrTKNCQ+N4B6FNoapk258zufb5s7I6m5t55/9eIbLnvup7/0+Sktk9pu+fKGUmPeEcO9g53tHYsvOEc8EGT/toM7X//w6O5t51/7ielL5nUd71p7+UUCe2vjlh0vbk6Gh0M1CSEwqyEkDAmZ0iCFpbeL8y7KI4xGERbd8Ge9nSfZd6T84XP/8Fdf+MWjz9gln63InDBSHdq/KRn66IEf/uz00UNv/dO37102pygpkCaZ1TIGc2mIulN9aX97JTexNHnS+vs2XPHJO3a9tXvPmzs23HfbH3/ws0LT9JYpE2798vV1dXkPDPT0dx45tnjdKo0Ik33vHNzzxkeHt79zziUrF164fPcbWzfcd3tdqfjETx7/aPuHydCAWZYr1lmaVAa6aSkt0CjFpXeI8y4ukokLo0tu/rO+02cbMLAu2vtXd1/2X7/38IdTr9W2T2SpmzF3Ui5XaZnW1ntob/u//Zevnj9t/qRo3tSWWmrlNPrwaF/fGDsS/d177dXGaUvXX7zhM5/a+/a25Ret7u3qmDx79u/+5ZfFxiktU1pu+/L1dQ15AUZ6+zoOf7R03Vo6KuS9dw7seev4kR3vLlu35IJrV6cpRwYqI/390+fPe+rHj/Yc6QxppWFiG4MNdB62kNECzKSw7C7nnfi8KsJoz8o7vtjd3uk73/nNN9dM1pFfbvrg4VNtTas/U8viqQtmxCXmIjuzc3P5t9/9L+tnXb16WqngzeRIx/DbH5wZy7Sjpo8d7Gs+d+3d3/zKmy+9vX/Hh9MWTr3za/dE+dxD//iTQt3kxgktN37umqbmvI/9UG/fiUNHlq9dI4o0Td/b0b5ve3vHvp0rLl5+/X03vb/9g02PvZ1Uq1feeXHO+2d+9uRY31nWxkKamGW0jBbETArn3K0uUs05cclQ95LLLxvq7rxrIb99ZZsNnX63I/vzxw/PuONva/HEugnNPm95lx199uHZ+178v+5cuWR2iZSe3rHNuzuGKrmE2l6NXxrAzd/56+6uk3/63Z8sFYm4+ML59/zFA9te3Xrs4Jl8voESSkWdOXf6rAWzz3R1N05o2bd99+DAaKUcGiZMP9Nx4IbP3USGJ3/6eN+pYRqa2xru+uq92za9u2vT5qw8GpIqLaWlFjKYSXHFXeojIC+IXahZ9eTiqfKLb908ZewjzSpDKP79Y9v31l3YtuYmjXMM5aGj751+4Td/vnryF66ZH+esMoY3th/tGUSV+QT+g1px5JzViy5b//vv/2zg1IhzBSKdOKfli//4FxTp6er/6P3jY6MhzpeqQ0NqGanVykjDpEkQC2m1sXXCovMWN7fmjh44vvHXz9aGxxhMvS5be+7F11762+//8uyJzqw2xqxGSxgCaVJccZdGXpAXiSIXku6d//1L6+9fPdn1nFBaqv5UVX6+cd+OE2PlAMnSVqldtGDyveuXTGkGKbv39R482pdZXLNo1JV25Cae8+kvvfb8y/ve3GWZ+FwdaMWm6IH/+1vvbds+/5xzkYRXHn9ioLe/qXVG06SZ5eFRnyucPXkwqQ4uWb1i7fU3H9y7Y8KU1vKovfbYi8lYxbJUVAr1DXd/7b4Th9s3//HldGTQ0jItYTAwSHHFJ9VFIjl1ylrPssazj/7DZ4pnDhTTxFFHM+serkxomDAwMDJaHRONGvKllqaomKuJhLFR2bTlWLmCzFCj7/HNRxaunrHuykf+5/eGT/VqVHK5OlrmY/vsP/ztwX0ftn94aN1ll8xZNH3z888e2vmepV6juqQy2tjW9Inrrpm1aPbrz28+deLE9Z+/t+Pwse0b38jKqWVVkBrnVlxy/kXXXP7w//jh8Jm+UBtmqDEE0KS44j7RWJ33XmuDHevn8AffuMn1HkMlSZOQy+fe/vBYhHD1BQscK1AlPBhEaoCe6Kxs3X06Cz6hVdXtrdXX3fr5E6f733r8D8nomM+1aFwKaVljue1bf17LalueejEr185Zu/LSW646cfjQludfHx2ozl4866obrx4YGPnT08/3na3Utzbf/fX7t27acvDd99KxxEIimopGLdOn3/cXn3vuV79t37k/qw7TUgYDTYor7hf1LopEnYQkO7335uUti1pL7cdPVqtjS2dOCoa+vjN//4UNdVECoRFeYUaGaPe+vkPH+lOLEqCXurGXV/zNdzc98fShd7ZakkTFieJyBkYFv+62q2cumfXUDx+uDtXUF9pmT73yzksnz5/Rf/pU26TpW1/asuO1D6qjI4XmCa3TW+/40h1//PmT3UdOZJUyLRFkoj7f1HzHV+/7aPeed5/bnI0NMyRmgTQprbxXRCXOi8859UjHchx2A10tVls0bXJfX+eMiXVXnz/7qvNmFGRMmQmgKjBJq/717SfODFQzxkOMXz3evx/5z/7PHzz9H784/t5+C4zrWiBO1Pu6unnnL73qjqsf/V8/HOkd9fnS5DlT11570azli5LKWBS5Ha+8cWDnkfIYXRzPWznvwmsu+/2/PTR6djirjsASEUA0LtZd/8Ddg91drz3yZDY2alliDKBJceV9qiJxXlxevY8iWXzh+Udee75n33bPIGYT6uILl81Yu3jSBQsnLppUrGPVSYagI0Ph5W3t5ZqWmd98dODVjiGdOPmB7/7z3jfe3P3qO1kSfK6BpMsXo/qGCdMm3fON+7c894y4aMHypS2tU44d2L/3rR2j/f2zly5YdflFxcamk51dJz76aO7SuT6qe+nXG2ujFWYVQY0Uwte3NNz+5Xv3btm688U/ZWPlkCVkCjMprrxXnRNfEBdpFEU5nbVy/r4nHk76e4WJMxE4o0aRtRSym9bM/cubVk0rZhJ45MTA1v1nx7Li20dO/6n97IhvcKWGFVdfdeW99+zb+u7Jox21sZTBcg31DZMnz1gw8/zLV0HR3dF9YOvOg+/u6Os6nVUzGlycK7VOmnPukmWXrJ6+YFpLa2PHoWN73jh46liX0+yi6y/t6z5zYOfBtesvnNDW9vgPf9rf0ZFVKrSMlsJMiud8Un0kPi/Oq49cFM+5YOmh5x6tG+1ZMX1CWi33DIx2D6dDaQqFzypfvW7ZX992fpRUNu/s3H9KXtt/asfJU2NRnpqDL+QaWuZdsGrlFetbpkx34pSa0ZKsUi73lepLE6bM+P33ftVz5Hg2djakFQYBRL2vm7YwqmuKSn7pusWX3Hh556GPinXTB/tHLBlcd/Xaarny2lOvFHKNO19+o/dER1IeZlajZQwZzKRwzifVx+q9OhWN4fIzz1mU9nf2bP79fWvnlxDSwOEkO9bbe6xntGvIZjZHP/vOXRzuf/y1w5v2nekYqabeURXiBV595At1rlSfr28u1DUamNZSWg0eTVNnfvJbX9v466cOb92VDHQxS0iBhFLbtMKkuebiXCG69lPXB6u98eSrlnmVdMaCWdfetaHvbP9zP/9N/8mz6VhIK6MMNYQqmVkINErhnHvExc5DvYjLi+bqWhvnrlxa2vfMv3zq0lp/t2RVkcw57j0++O0fbRypFW6+ZPnJruN7jw+NITIQUIEnKAJ1TqMco2JU15Krn0g6QJzLxKsvNq2/94ZcPnrmRw+NnTltlRGAGvumeedIvhkuP2VO222fu+XZR549eajH0hqtqo71zaW0Wh7t689qzCo1ZgmtCqYMKY00k/zye5zG6k1jB58XiXN1xUUXrTmz6We3LSoVXaiVx2a25G6+aNFg1b7yvZff+ahG1CDBXJ4wQBA86EUd1MRTIXR5LbYUJswinUDVUbzzhbo5y2dd++nbn/7Jg0e3vVcbOEuEfMvEhplLzRWjQnHDPVeCtvG3L1WHy0yqliWEwVJayixYZpZmCClZA1MLGUgjJb/8k6peHSTy4goQ53O5pZdcsv+5B8uHd0Ac6Ra1Rf/7O3dOaG7425++9vSODkgASCrEMI4RGEGceMClqt7o44ap+YZJLq6nIM0yqFfn61tK199zZa6h4fHv/2SoszurluumzClMmiW5ePEFCz+x4dJnfvbH7uMnLalklZplASEwZGRgljIYQ0YGMoWlNCOMBsktu8s5rypwXjQWF8Wl4uKL1r7/5M9HO9sNItTYqhcuaFwwc9ILW492V0AJoACx0CgpRIEYcKrU2AAEyRda5+YKzcWGiWPl4SQjxDmnLo5mzG665fN3vb9r75tPbKwMDpcmzSi2TWqbM/H6+2/Z/sq29zbvDLXRfEO9IBo8edyyDCGzkMECjLRgNDKAASGjBYCSW3qHinNOoF58rM43TJ40Zd6s3Y/+mLUxYyAhFLFEGQwRJaJmEIVFLmQmpIxzquq9o2QZ1NVPyjfPLNS3FvLFof7eNAO8g1JclMtHC5dPufjGa4/sO7zz9TfippbpSxasu/ay4/uObnl6S3V4MCRVHynA6ugQsiykKUIgCRhpNNIIGkIGywiT3OLbVdU5Fe/hIlE3aeFSDZUjLz/FrApmtAwqgJHEOFFIwDjzYqQAoqrOO28MBokb2uKmqa7QUt880bJ0qPcMqOJhCoHz6uOCNE8ufeKm61qmTkY+KtTXvf/23l2v7BobGLK0ypAyrcIys8RCZlkGM8DAwHEGGmgmloGBMMktuk1ExauLclAviqnLltcGezrefMVqFZCCDGoUAgKKQCgETAwUAQSA+hwFEuVy9W25YqtEdaXWqT72SVId6TkDgo4Uc4y9qCrSdNiy3rZZsyfMW1Jj3NNxJh2rhCQ1GtMqstSyxCwzy5CRDGAGBJA0Y1AGA4IgBFJyi24BnKhoFKuLxGHa8sUO6cHnn2KSmKWiRAhQRxEJFAMVVAEDYBAIHHze10/I1bdIVBQp1jdPjYp5E0uSZLjntEAgAUJn3okIsrQ8WB3ugPjCxNlTzrt0oPtkWh61YGDKkFiWMc0spGaGQDDQApEJjQaawABkgAUzyS26EfCAqnMa5dS5xhkT565auf2hB9Oh4RDGAFMjKKYKCRKESogCChhUXFSXb5rqCvVUJz5XaJyaKzZCTcTKw8NjA2chFFIFDrBQq432ZWMDzCoQJ3H9wmvvHBkaHjndSyZkQssYMksyMqMZSFigBTCQgIFmJMFAGo2SW3iDqAOciMLH6iKNotmrl0UaPnz2mdrAWUGmlgFizsMBqkhThACNJSq6ulZfqM/lChQ19YWm1lJDq4mnUISVgb7RwbMCUdIhS8r9tdEepjUGUD5G+GlrLmldsuz4tj1MUmOCkFgwZhktAAZmNKMZGGgkQRoIMNBIUOIFG0S9UiGOUSQSibi4kJ+2cmHjpJazx48OdXVaZr5YKja3NkydFse59ldfyo5/2Ngy9WxWb1GeIuJj9VGxsbnQ0KCiFG/inNpo76nqwIAImFZqw6dDdRAwUGhqACQItTBx+sr7Hzh94HDfkWMMCZkyTc0IC2QQC2QgDQykGQESJGg0AJR43gYRp1Co0kVwTiRSOI1dqa1hwuy5peYWF+eMyNKsMjJWHegd6+pyx7beed2Vm/aPnE2LGVTjfFwoxXlAAIhARLxqGDtzsjbYXxvtSQa7hQEqUDEThoCPGUBoNOncdTMuWN/z0fGBzsMhGbOkBoiFICGQATDSjAYzYhxBwgwkAYnnXivqRATioA5OBV7Ei3NQB/EujlzOA6SpUCFUWqX9nS9fvUybpz/xfqUsTRSfK+aiOIVFFC9CB8ux1tf50UDXR1l50AFONYgECEMQAqBARGFZTVxUaJsxeflFvlDXd2x/ebDHLDAjzUCCgePMCAMpIIw0AgQo8ZxroCrOCVQocApVESfOiYshKqIQJ6IQVXXw4mC1nqOr6ge+cs91v9w1+l5fo0msGgqlWCUmnXMWh0q55+jpI3uySlmjCBCQhJgZAgGI0PnI0pQho2TQoD5umLa0ZfbyWmVk6PSRtJaQQiNopIFGM6GBhAEkQYASzbwSzsM5hQpEHESFIlCvPhJx4gRwQi9OoSre1Te1jJ1sz53e+Y8PXNVrDT9/X4elkRAl4lw+zjmXlAeO7Rno+hAhFfVQZ1TC0QIsCEnQ+TytyiQBlYHIGZ8AAAPkSURBVJpCUqFCYvHFxmnz8i2t5cGz1dEhC0YSNEJghAUhAYL/CSbRjPUQhfeiDhBRiIOIQLyoF/WiAjiBiIfG+ZYZ89PBvlO7344r3V+7ev4Va8/7yXth22ALJBKjMGhWHunYW+45Ij4WAQFSQLFggEAImovyCGlIhiEEARXAhAIqxQPqC/XF5olQV6uMhBCI/2QEKSQ4zggClGjG5RinDi6CjIMoRATiIJGoh3gRVaErRK1zl6SjI107XrGk6tLKFfMK37zzqveHcg/uc1XXjKyWDnUPHdsdKr3OqyFvEIBiJhhHA4Xi4zxDmiUjAMFMQAogAgJQQCCR0FPFx3nNFSBCCwaQFAAcZyAJAUzcjMsEgCjFqSgUAkJU1EO8aAREcE69a50zTxE6t75saRmgWDotTv7pgeuL9fU/2VM+MDaxfKZ9+MQHDFVVEko6ioAmBEB8jC7KCZhWRwADDDQlTQgFCEAgAnpBRFGIiKo4J96JOIqQQhhIkIAAJm76JRDFOBmnIoJxotBIREU9EIuPGia1Nba2Hn/n5aw8JAqSAsvXhv7u7ktWLZn5avvoL7Z0DZ1u16hEGrOUCAAxjiAExDgX5QQMtWEyAAQNIECMEwACKEQBBRxERRQiUBEVqIMIoQAxjgQIQHTaxaSKighkHBRQqIMqRFVdrlTf0DZFwd7D+ypnjksUIYoIE5qvDd6xZuG9V635/evv/mH7CfMFjRvV10E0S4aYVUHQ8J/EeSeiIRmmpYCBhAAkxgkgCihEQIUI4AAVEYjCiagQAhF8TPAxjhOKyNSLBaJCiAoEIoQTVYiP4nypaYI6Gz17qtLfa2lZLBCAz4lzQHDVkXOn1V+5ZsVPn900yEaAoIjGrjBB8/UhKYdaGUbAnBPno7Q6SKZgAA0fE4wTQBRQQCAKCCCAA1REoAoFRCkQEfz/SBCgiJt8EQSAiAAQigLinC/UNauLqkO9tZEzZgHjGIAAGKDiYhXHNGnKWXNdfKJvKJMCAAmZEkFizTf6QiNDSKtjIowinyUjllUAAwwgIKBAAAhEIQoIIIACCghUoSIQiEAEAohgHAEKxpEQipu8jhBAAAgMIs75KFfKqmNJeZSWCVMICYAAApCCEKi6ghlpmUhKGjTCOMuUQvEUUR9HhRYCsGBpOUtGAAMIEiIYR4EIRCECCERBARQQUaVinAAQD3WgAYQoIBhnBiEA0UlrII4iAIVQFcAsqVrIMI4EKCSFIEADg5AQgSjhwAAahBgnAhpIqAcMoGje5xrMslAbAQMIAQhCFCIgIAIBIBABFFBAxkEAUQggIlCIwkgRiGAcCRJiIP9fV0hn/WvfmBUAAAAASUVORK5CYII=';

/* ============ STORAGE ============ */
const S={get(k,d){try{const v=localStorage.getItem('se_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('se_'+k,JSON.stringify(v))}catch(e){}}};
let mem={};const store={get:(k,d)=>k in mem?mem[k]:(mem[k]=S.get(k,d)),set:(k,v)=>{mem[k]=v;S.set(k,v);if(k==='qs')window._qsc=null}};

/* ============ I18N ============ */
const LANGS={en:'English',hi:'हिन्दी',gu:'ગુજરાતી',mr:'मराठी',bn:'বাংলা',ta:'தமிழ்',te:'తెలుగు',ur:'اردو'};
const T={
en:{home:'Home',practice:'Practice',exams:'Exams',library:'Library',progress:'Progress',admin:'Admin',login:'Log in',logout:'Log out',start:'Start practice',cls:'Class / Goal',subj:'Subject',chap:'Chapter',diff:'Difficulty',num:'Number of questions',timed:'Timer',any:'All',easy:'Easy',std:'Standard',adv:'Advanced',next:'Next',prev:'Previous',submit:'Submit test',score:'Score',review:'Review answers',retry:'Practise mistakes',bookmark:'Bookmark',noQ:'No questions match yet. Add some in Admin.',untimed:'Untimed',min:'min',mark:'Mark for review',hello:'Hello',heroA:'Practice smarter.',heroB:'Learn better.',heroC:'Achieve more.',heroP:'Chapter-wise practice for Classes 1–12, board exam mocks, and a growing bank for competitive and international exams. Science games and 3D labs make learning fun.',mock:'Take a mock test',avail:'questions available'},
hi:{home:'होम',practice:'अभ्यास',exams:'परीक्षाएँ',library:'पुस्तकालय',progress:'प्रगति',admin:'एडमिन',login:'लॉग इन',logout:'लॉग आउट',start:'अभ्यास शुरू करें',cls:'कक्षा / लक्ष्य',subj:'विषय',chap:'अध्याय',diff:'कठिनाई',num:'प्रश्नों की संख्या',timed:'टाइमर',any:'सभी',easy:'आसान',std:'सामान्य',adv:'कठिन',next:'अगला',prev:'पिछला',submit:'टेस्ट जमा करें',score:'अंक',review:'उत्तर देखें',retry:'गलतियों का अभ्यास',bookmark:'बुकमार्क',noQ:'अभी कोई प्रश्न नहीं। एडमिन में जोड़ें।',untimed:'बिना समय',min:'मिनट',mark:'समीक्षा हेतु चिह्नित',hello:'नमस्ते',heroA:'स्मार्ट अभ्यास।',heroB:'बेहतर सीखें।',heroC:'अधिक पाएँ।',heroP:'कक्षा 1–12 के लिए अध्याय-वार अभ्यास, बोर्ड परीक्षा मॉक टेस्ट और प्रतियोगी परीक्षाओं के लिए बढ़ता प्रश्न बैंक।',mock:'मॉक टेस्ट दें',avail:'प्रश्न उपलब्ध'},
gu:{home:'હોમ',practice:'અભ્યાસ',exams:'પરીક્ષાઓ',library:'લાઇબ્રેરી',progress:'પ્રગતિ',admin:'એડમિન',login:'લૉગ ઇન',logout:'લૉગ આઉટ',start:'અભ્યાસ શરૂ કરો',cls:'ધોરણ / લક્ષ્ય',subj:'વિષય',chap:'પ્રકરણ',diff:'મુશ્કેલી',num:'પ્રશ્નોની સંખ્યા',timed:'ટાઈમર',any:'બધા',easy:'સરળ',std:'સામાન્ય',adv:'અઘરું',next:'આગળ',prev:'પાછળ',submit:'ટેસ્ટ સબમિટ કરો',score:'ગુણ',review:'જવાબ જુઓ',retry:'ભૂલોનો અભ્યાસ',bookmark:'બુકમાર્ક',noQ:'હજી કોઈ પ્રશ્ન નથી. એડમિનમાં ઉમેરો.',untimed:'સમય વગર',min:'મિનિટ',mark:'સમીક્ષા માટે ચિહ્નિત',hello:'નમસ્તે',heroA:'સ્માર્ટ અભ્યાસ.',heroB:'વધુ સારું શીખો.',heroC:'વધુ મેળવો.',heroP:'ધોરણ 1–12 માટે પ્રકરણવાર અભ્યાસ, બોર્ડ પરીક્ષા મૉક ટેસ્ટ અને સ્પર્ધાત્મક પરીક્ષાઓ માટે વધતી પ્રશ્ન બેંક.',mock:'મૉક ટેસ્ટ આપો',avail:'પ્રશ્નો ઉપલબ્ધ'}
};
const t=k=>(T[store.get('lang','en')]||T.en)[k]||T.en[k]||k;
function setLang(l){store.set('lang',l);render()}

/* ============ SEED DATA ============ */
// Drive chapters found in Saurabh's Google Drive (NCERT Class 9 Science files)
const DRIVE=[['iesc1ps','1T0Lh0ogFOrpcI19rRMagpcPeeNZuRP6r','Prelims / Contents'],['iesc101','1deDXyd3YkvXyEkhNycaPJWKKYKW5n3JS'],['iesc102','1L9fC5jFdbElyXOizRoiesgKWuRYMr2oK'],['iesc103','1kJ-VDeYjMHvmvb2Q3209wqrxGWpTojQR'],['iesc104','1vrfHWEje_NeJAaK1pD-6IwZZ4zDSrM93'],['iesc105','1qXwfsAceO-1PXpFAffYtlX56kQIE8caL'],['iesc106','1toFtbYZN5Cc2UkgOBnOQ_qyEvTQURmN3'],['iesc107','1hp928TVKOyXNWax-grSCajbZDLa00J9O'],['iesc108','186b-PE7WRLQXJotcu9Kyh0Z7A5hx3HNd'],['iesc109','1zWYlq3peS4X2L8shMwEELEQqNy2qinV6'],['iesc110','12fjP8qVPnQHGP8XdgqXm6R-9PpTkr0ZF'],['iesc111','17tvgoBibNvDmvInJ9teRzTgpkzO3cTfV'],['iesc112','1-MxAXLIG-WIWrJzC10_9ZfatG9kgD3nU'],['iesc113','1Llsau7EtZ0yF4F0xr0D0L5COy3bCBM96'],['Science SQP','15uCJEh4ptW8dTWcwPu8pXvCa2NC1yNl4','Science sample question paper']]
 .map(([f,id,n],i)=>({id:f,cls:'Class 9',subj:'Science',title:n||('Chapter '+(i)+' ('+f+')'),url:'https://drive.google.com/file/d/'+id+'/view',src:'Google Drive (owner upload)'}));

const F=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
let qid=1;const Q=(cls,subj,chap,diff,q,o,a,ex)=>({id:'q'+(qid++),cls,subj,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});


/* ---- Class 10 Science: original questions following the CBSE SQP 2025-26 pattern (objective items) ---- */
const AR=['Both A and R are true, and R is the correct explanation of A','Both A and R are true, but R is not the correct explanation of A','A is true, but R is false','A is false, but R is true'];
const S10=(sec,chap,diff,q,o,a,ex)=>({id:'s10_'+(qid++),cls:'Class 10',subj:'Science',sec,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original; pattern from CBSE SQP 2025-26 (cbseacademic.nic.in)'});

const MOCKS=[{id:'cbse10sci',name:'CBSE Class 10 Science – Objective section',cls:'Class 10',subj:'Science',mins:25,plan:{Biology:9,Chemistry:8,Physics:3},
 note:'Follows the 1-mark items of the CBSE SQP design (unchanged for 2026-27; Q1–9 Biology, Q17–24 Chemistry, Q30–32 Physics: 20 MCQ and assertion-reason items). The 2–5 mark written questions are not included. Questions are original, not copied from the paper.',src:'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-SQP.pdf'},
 {id:'cbse10math',name:'CBSE Class 10 Maths – Objective section',cls:'Class 10',subj:'Mathematics',mins:25,plan:{MCQ:18,AR:2},note:'Follows the 1-mark Section A of the CBSE sample paper design for 2026-27 (18 MCQs and 2 Assertion–Reason). The written 2–5 mark questions are not included. All questions are original, not copied from the paper.',src:'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-SQP.pdf'},
 {id:'cbse12phy',name:'CBSE Class 12 Physics – Objective section',cls:'Class 12',subj:'Physics',mins:20,plan:{MCQ:12,AR:4},note:'Follows the 1-mark Section A of the CBSE sample paper design for 2026-27 (12 MCQs and 4 Assertion–Reason). The written 2–5 mark questions are not included. All questions are original, not copied from the paper.',src:'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Physics-SQP.pdf'},
 {id:'cbse12chem',name:'CBSE Class 12 Chemistry – Objective section',cls:'Class 12',subj:'Chemistry',mins:20,plan:{MCQ:12,AR:4},note:'Follows the 1-mark Section A of the CBSE sample paper design for 2026-27 (12 MCQs and 4 Assertion–Reason). The written 2–5 mark questions are not included. All questions are original, not copied from the paper.',src:'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Chemistry-SQP.pdf'},
 {id:'cbse12bio',name:'CBSE Class 12 Biology – Objective section',cls:'Class 12',subj:'Biology',mins:20,plan:{MCQ:12,AR:4},note:'Follows the 1-mark Section A of the CBSE sample paper design for 2026-27 (12 MCQs and 4 Assertion–Reason). The written 2–5 mark questions are not included. All questions are original, not copied from the paper.',src:'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Biology-SQP.pdf'},
 {id:'cbse12math',name:'CBSE Class 12 Maths – Objective section',cls:'Class 12',subj:'Mathematics',mins:25,plan:{MCQ:18,AR:2},note:'Follows the 1-mark Section A of the CBSE sample paper design for 2026-27 (18 MCQs and 2 Assertion–Reason). The written 2–5 mark questions are not included. All questions are original, not copied from the paper.',src:'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Maths-SQP.pdf'}];
const EXAMS=[
 {name:'CBSE Class 10 Science',cat:'Board exam',body:'CBSE',url:'https://cbseacademic.nic.in',pattern:'Verified',mock:'cbse10sci'},{name:'NEET UG',cat:'Indian entrance',body:'NTA',url:'https://neet.nta.nic.in'},{name:'JEE Main',cat:'Indian entrance',body:'NTA',url:'https://jeemain.nta.nic.in'},{name:'JEE Advanced',cat:'Indian entrance',body:'IIT (organising)',url:'https://jeeadv.ac.in'},{name:'CUET UG',cat:'Indian entrance',body:'NTA',url:'https://cuet.nta.nic.in'},{name:'NEST',cat:'Indian entrance',body:'NISER/UM-DAE CEBS',url:'https://www.nestexam.in'},{name:'CLAT',cat:'Indian entrance',body:'Consortium of NLUs',url:'https://consortiumofnlus.ac.in'},{name:'CAT',cat:'Indian entrance',body:'IIMs',url:'https://iimcat.ac.in'},
 {name:'UPSC CSE / NDA',cat:'Government',body:'UPSC',url:'https://upsc.gov.in'},{name:'SSC exams',cat:'Government',body:'SSC',url:'https://ssc.gov.in'},{name:'IBPS PO / Clerk',cat:'Government',body:'IBPS',url:'https://www.ibps.in'},
 {name:'IELTS',cat:'International',body:'IELTS partners',url:'https://ielts.org'},{name:'TOEFL',cat:'International',body:'ETS',url:'https://www.ets.org/toefl'},{name:'GRE',cat:'International',body:'ETS',url:'https://www.ets.org/gre'},{name:'SAT',cat:'International',body:'College Board',url:'https://satsuite.collegeboard.org/sat'}
].map(e=>({pattern:'Not yet verified',mock:false,...e}));


/* ---- Batch 3: original, pattern-style questions for NDA, CAT, CLAT UG, CTET Paper 1 ---- */
const X3=(cls,subj,chap,diff,q,o,a,ex)=>({id:'x3_'+(qid++),cls,subj,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (exam-style), Saurabh Eduverse'});
const NDA='UPSC NDA & NA',CATX='CAT',CLAT='CLAT UG',CTET='CTET Paper 1 (Class 1–5)';


/* ---- Batch 4: Classes 1–5 (original, NCERT-aligned topics) ---- */
const P=(c,subj,chap,diff,q,o,a,ex)=>({id:'p5_'+(qid++),cls:'Class '+c,subj,chap,diff,lang:subj==='Hindi'?'hi':'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});


/* ---- Batch 5: Classes 6–8, mapped to the new NCERT books (Curiosity, Ganita Prakash, Exploring Society: India and Beyond) ---- */
const BK={Science:'Curiosity',Mathematics:'Ganita Prakash','Social Science':'Exploring Society: India and Beyond',English:'Language skills',Hindi:'भाषा कौशल'};
const M=(c,subj,chap,diff,q,o,a,ex)=>({id:'m8_'+(qid++),cls:'Class '+c,subj,chap,diff,lang:subj==='Hindi'?'hi':'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original; chapter from NCERT '+BK[subj]+' (Class '+c+')'});


/* ---- Batch 6: HOTS / exercise-style questions (original), Classes 6–10 ---- */
const H=(c,subj,chap,q,o,a,ex,sec)=>({id:'h6_'+(qid++),cls:'Class '+c,subj,chap,sec,diff:'adv',type:'HOTS',lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original HOTS question (exercise style), Saurabh Eduverse'});


/* ---- Batch 7: Classes 11–12 (original), chapter names as in NCERT books ---- */
const K=(c,subj,chap,diff,q,o,a,ex)=>({id:'k12_'+(qid++),cls:'Class '+c,subj,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});


/* ---- Batch 8: Class 9 "Exploration" (NCERT 2026) — new versions of exercise patterns (new values, new wording) ---- */
const E9=(chap,diff,q,o,a,ex)=>({id:'e9_'+(qid++),cls:'Class 9',subj:'Science',chap,diff,type:'Exercise-style',lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original; modelled on the exercise pattern of NCERT Exploration (Grade 9)'});
const C4='Describing Motion Around Us',C6='How Forces Affect Motion',C7='Work, Energy, and Simple Machines';

/* Rename Class 9 chapters to the new NCERT "Exploration" titles */
const C9MAP={'Motion':C4,'Force and Laws of Motion':C6,'Work and Energy':C7,'Sound':'Sound Waves: Characteristics and Applications','Atoms and Molecules':'Atomic Foundations of Matter','Structure of the Atom':'Journey Inside the Atom','The Fundamental Unit of Life':'Cell: The Building Block of Life','Tissues':'Tissues in Action','Is Matter Around Us Pure?':'Exploring Mixtures and their Separation','Matter in Our Surroundings':'Matter in Our Surroundings (earlier syllabus)','Gravitation':'Gravitation (earlier syllabus)'};

/* Library: real chapter titles from the book's contents page */
const C9T=['Exploration: Entering the World of Secondary Science','Cell: The Building Block of Life','Tissues in Action','Describing Motion Around Us','Exploring Mixtures and their Separation','How Forces Affect Motion','Work, Energy, and Simple Machines','Journey Inside the Atom','Atomic Foundations of Matter','Sound Waves: Characteristics and Applications','Reproduction: How Life Continues','Patterns in Life: Diversity and Classification','Earth as a System: Energy, Matter, and Life'];
DRIVE.forEach(d=>{const m=d.id.match(/^iesc1(\d\d)$/);if(m)d.title='Ch '+(+m[1])+' · '+C9T[+m[1]-1];if(d.id==='iesc1ps')d.title='Exploration (Grade 9) – Prelims & Contents'});


/* ============ STATE ============ */

/* ---- Batch 13: more Class 6–8 Science practice (original), NCERT Curiosity chapters ---- */
let q13n=0;const Q13=(c,chap,diff,q,o,a,ex)=>({id:'c68_'+c+'_'+(++q13n),cls:'Class '+c,subj:'Science',chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original; chapter from NCERT Curiosity (Class '+c+')'});


/* ---- Batch 14: Class 10 Science & Maths, Class 11–12 Physics (original), NCERT chapter names ---- */
let q14n=0;const Q14=(c,subj,chap,diff,q,o,a,ex)=>({id:'u14_'+c+'_'+(++q14n),cls:'Class '+c,subj,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});


/* ---- Batch 15: Class 11–12 Chemistry, Biology and Mathematics (original), NCERT chapter names ---- */
let q15n=0;const Q15=(c,subj,chap,diff,q,o,a,ex)=>({id:'v15_'+c+'_'+(++q15n),cls:'Class '+c,subj,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});


/* ---- Batch 16: Class 6–8 Mathematics and Social Science (original), new NCERT chapter names ---- */
let q16n=0;const Q16=(c,subj,chap,diff,q,o,a,ex)=>({id:'w16_'+c+'_'+(++q16n),cls:'Class '+c,subj,chap,diff,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original; chapter from NCERT '+({Mathematics:'Ganita Prakash','Social Science':'Exploring Society: India and Beyond'}[subj])+' (Class '+c+')'});


/* ---- Batch 17: Classes 1–5, Class 6–8 English & Hindi, Class 11–12 Commerce (original) ---- */
let q17n=0;const Q17=(c,subj,chap,diff,q,o,a,ex)=>({id:'z17_'+c+'_'+(++q17n),cls:'Class '+c,subj,chap,diff,lang:subj==='Hindi'?'hi':'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});

/* ============ SEED18: board-pattern and exam-pattern practice (original, Nov 2026) ============
   Assertion–Reason, case-based and competency items follow the CBSE Sample Question Paper design for 2026-27
   (CBSE says the paper design is unchanged from 2025-26). All questions are original; none are copied from past papers. */
let q18n=0;
const B18SRC='Original; CBSE board pattern (SQP 2026-27 design, cbseacademic.nic.in)';
const X18SRC='Original practice question in the official exam pattern (Saurabh Eduverse)';
const AR_OPTS=['Both A and R are true, and R is the correct explanation of A.','Both A and R are true, but R is not the correct explanation of A.','A is true, but R is false.','A is false, but R is true.'];
const Q18=(c,subj,chap,diff,type,q,o,a,ex,sec)=>{const cls=typeof c==='number'?'Class '+c:c;return {id:'b18_'+(++q18n),cls,subj,...(sec?{sec}:{}),chap,diff,type,lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:cls.startsWith('Class ')?B18SRC:X18SRC}};
const AR18=(c,subj,chap,diff,A,R,a,ex,sec)=>Q18(c,subj,chap,diff,'Assertion–Reason',`<b>Assertion (A):</b> ${A}<br><b>Reason (R):</b> ${R}`,AR_OPTS,a,ex,sec);
const CASE18=(c,subj,chap,diff,passage,items,sec,type)=>items.map(([q,o,a,ex])=>Q18(c,subj,chap,diff,type||'Case-based',`<div class="casebox">${passage}</div>${q}`,o,a,ex,sec));
const CQ18=(c,subj,chap,diff,q,o,a,ex,sec)=>Q18(c,subj,chap,diff,'Competency',q,o,a,ex,sec);
const MQ18=(c,subj,chap,diff,q,o,a,ex,sec)=>Q18(c,subj,chap,diff,String(c).startsWith('Class')||typeof c==='number'?'Board-pattern MCQ':'Exam-pattern',q,o,a,ex,sec);
const TBL18=(head,rows)=>`<table class="ctbl"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const BANK_CA=[['IBPS PO','Computer Aptitude'],['SBI PO','Computer Aptitude'],['IBPS RRB PO & Office Assistant','Computer Aptitude'],['IBPS Clerk','Computer Knowledge'],['SBI Clerk','Computer Knowledge']];
const CA18=[
['Memory and Storage','easy','1 kilobyte (KB) is equal to:',['1000 bits','1024 bytes','1000 bytes','1024 bits'],1,'In computing, 1 KB = 2¹⁰ = 1024 bytes.'],
['Memory and Storage','easy','Which of these memories is volatile?',['ROM','Hard disk','RAM','Pen drive'],2,'RAM loses its contents when the power is switched off.'],
['Memory and Storage','std','Which of these is the fastest to access?',['Cache memory','Main memory (RAM)','Hard disk','Optical disc'],0,'Cache sits closest to the CPU and is faster than RAM, which is faster than disks.'],
['Computer Fundamentals','easy','The part of a computer that carries out instructions is the:',['Monitor','CPU','Keyboard','Printer'],1,'The Central Processing Unit fetches, decodes and executes instructions.'],
['Computer Fundamentals','easy','Which of these is an input device?',['Speaker','Plotter','Scanner','Monitor'],2,'A scanner sends data into the computer; the others give output.'],
['Number Systems','std','The binary form of the decimal number 10 is:',['1010','1001','1100','0110'],0,'10 = 8 + 2 = 1·2³ + 0·2² + 1·2¹ + 0·2⁰ = 1010.'],
['MS Office','easy','In MS Word and MS Excel, the shortcut to copy selected content is:',['Ctrl + V','Ctrl + X','Ctrl + C','Ctrl + Z'],2,'Ctrl + C copies, Ctrl + X cuts, Ctrl + V pastes and Ctrl + Z undoes.'],
['MS Office','std','In MS Excel, the reference $A$1 is a:',['relative reference','absolute reference','mixed reference','circular reference'],1,'The $ signs fix both the column and the row, so it does not change when copied.'],
['Internet','easy','HTTP stands for:',['HyperText Transfer Protocol','High Transfer Text Protocol','HyperText Transmission Process','Hyper Terminal Transfer Protocol'],0,'HTTP is the protocol used to transfer web pages.'],
['Internet','easy','URL stands for:',['Universal Resource Link','Uniform Resource Locator','Unique Reference Locator','Uniform Routing Link'],1,'A URL is the address of a resource on the web.'],
['Internet','std','Which protocol is used to send email?',['FTP','SMTP','POP3 only','HTTP only'],1,'SMTP (Simple Mail Transfer Protocol) sends mail; POP3 and IMAP are used to receive it.'],
['Networking','std','An IPv4 address is made of:',['16 bits','32 bits','64 bits','128 bits'],1,'IPv4 uses 32 bits, written as four numbers from 0 to 255. IPv6 uses 128 bits.'],
['Networking','std','A firewall is used to:',['increase the speed of the internet','monitor and control incoming and outgoing network traffic','store backup files','print documents over a network'],1,'A firewall allows or blocks traffic according to security rules.'],
['Security','easy','A fake email that pretends to be from a bank and asks for your password is an example of:',['spamming','phishing','hacking a printer','formatting'],1,'Phishing tries to steal sensitive details by pretending to be a trusted sender.'],
['Security','std','Malware that locks your files and demands payment to unlock them is called:',['spyware','adware','ransomware','firmware'],2,'Ransomware encrypts data and demands a ransom.'],
['Security','std','Using a password and also an OTP sent to your phone when you log in to net banking is an example of:',['single sign-on','two-factor authentication','encryption only','a captcha'],1,'Two different factors (something you know and something you have) are checked.'],
['DBMS','std','In a database table, the field that uniquely identifies each record is the:',['foreign key','primary key','candidate row','index page'],1,'A primary key cannot repeat and cannot be empty.'],
['Operating Systems','easy','Which of these is NOT an operating system?',['Windows','Linux','macOS','Oracle Database'],3,'Oracle Database is a database management system, not an operating system.']
];


/* Remove exact repeats: same class/exam, same question text and same correct answer (first copy is kept). */
function dedupQs(a){const seen=new Set(),n=x=>String(x==null?'':x).replace(/<[^>]+>/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');return (a||[]).filter(q=>{if(!q||!q.o)return true;const k=q.cls+'|'+n(q.q)+'|'+n(q.o[q.a]);if(seen.has(k))return false;seen.add(k);return true})}
const OFFICIAL_PAPERS=[
 ['Class X · Science SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-SQP.pdf'],
 ['Class X · Maths Standard SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-SQP.pdf'],
 ['Class X · Maths Basic SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsBasic-SQP.pdf'],
 ['Class X · Social Science SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/SocialScience-SQP.pdf'],
 ['Class XII · Physics SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Physics-SQP.pdf'],
 ['Class XII · Physics marking scheme 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Physics-MS.pdf'],
 ['Class XII · Chemistry SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Chemistry-SQP.pdf'],
 ['Class XII · Biology SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Biology-SQP.pdf'],
 ['Class XII · Mathematics SQP 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Maths-SQP.pdf'],
 ['Class XII · Mathematics marking scheme 2026-27','https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Maths-MS.pdf'],
 ['All CBSE sample papers (every subject)','https://www.cbse.gov.in/cbsenew/samplepaper.html'],
 ['Sample paper archive (earlier years)','https://cbseacademic.nic.in/sqp_archive.html'],
 ['CBSE previous years’ question papers','https://www.cbse.gov.in/cbsenew/question-paper.html']];
function offPapersHTML(){return `<section class="reveal card"><p class="eye">Past papers · official sources</p><h3 style="font-size:1.25rem">📄 CBSE sample papers and previous years’ papers</h3><p class="dim small">These open on CBSE’s own websites. Our board-pattern questions are original practice in the same design: MCQs, Assertion–Reason, case-based and competency questions.</p><div class="offp">${OFFICIAL_PAPERS.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join('')}</div></section>`}
const PENDING=/^(s29_|s30_|s31_|s32_|s35_|gm9_|ss9_|sci10_|hot10_)/;
const revCls=a=>a.map(x=>!PENDING.test(x.id||'')&&/^Draft/.test(x.status||'')&&!x.userAdded?{...x,status:'Teacher reviewed'}:x);
const db={
 qs:()=>window._qsc||(window._qsc=dedupQs((localStorage.getItem('se_qs')!==null?(d=>store.get('qs',d)):(d=>d))(revCls([...SEED,...SEED2,...SEED3,...SEED4,...SEED5,...SEED6,...SEED7,...SEED8,...SEED9,...SEED10,...SEED11,...(typeof SEED12!=='undefined'?SEED12:[]),...SEED13,...SEED14,...SEED15,...SEED16,...SEED17,...SEED18,...(typeof SEED19!=='undefined'?SEED19:[]),...(typeof SEED20!=='undefined'?SEED20:[]),...(typeof SEED21!=='undefined'?SEED21:[]),...(typeof SEED22!=='undefined'?SEED22:[]),...(typeof SEED23!=='undefined'?SEED23:[]),...(typeof SEED24!=='undefined'?SEED24:[]),...(typeof SEED25!=='undefined'?SEED25:[]),...(typeof SEED26!=='undefined'?SEED26:[]),...(typeof SEED27!=='undefined'?SEED27:[]),...(typeof SEED28!=='undefined'?SEED28:[]),...(typeof SEED30!=='undefined'?SEED30:[]),...(typeof SEED31!=='undefined'?SEED31:[]),...(typeof SEED32!=='undefined'?SEED32:[]),...(typeof SEED32B!=='undefined'?SEED32B:[]),...(typeof SEED33!=='undefined'?SEED33:[]),...(typeof SEED34!=='undefined'?SEED34:[]),...(typeof SEED35!=='undefined'?SEED35:[]),...(typeof SEED29!=='undefined'?SEED29:[]),...(typeof SEED_KV9!=='undefined'?SEED_KV9:[]),...(typeof SEED_CAF!=='undefined'?SEED_CAF:[]),...(typeof SEED_GM9!=='undefined'?SEED_GM9:[]),...(typeof SEED_SS9!=='undefined'?SEED_SS9:[]),...(typeof SEED_SCI10!=='undefined'?SEED_SCI10:[]),...(typeof SEED_HOT10!=='undefined'?SEED_HOT10:[]),...(typeof SEED_JEE_PYQ!=='undefined'?SEED_JEE_PYQ:[]),...(typeof SEED_JEE_ORIG!=='undefined'?SEED_JEE_ORIG:[]),...(typeof SEED_NEET_PYQ!=='undefined'?SEED_NEET_PYQ:[]),...(typeof SEED_NEET_EXPERT!=='undefined'?SEED_NEET_EXPERT:[])])))),saveQs:v=>store.set('qs',v),
 lib:()=>store.get('lib',DRIVE),saveLib:v=>store.set('lib',v),
 exams:()=>store.get('exams',EXAMS),saveExams:v=>store.set('exams',v),
 brand:()=>store.get('brand',{name:'Saurabh Eduverse',tag:'Practice Smarter. Learn Better. Achieve More.',pri:'#2f8fe8',logo:''}),
 user:()=>store.get('user',null),attempts:()=>store.get('attempts',[]),bm:()=>store.get('bm',[])
};
let view='home',quiz=null,timerId=null;
let pf={mode:'school',cls:'',subj:'',chap:'',diff:'',num:10,time:0};
const SUBJ={Science:['🔬','#2F8FE8'],Mathematics:['➗','#7A5AF8'],Physics:['⚛️','#14B8A6'],Chemistry:['🧪','#E0A106'],Biology:['🧬','#16A34A'],English:['📖','#DB2777'],'Social Science':['🌍','#0EA5E9']};
const sIco=s=>(SUBJ[s]||['📘','#2F8FE8']);
const SEC={Biology:'#16A34A',Chemistry:'#E0A106',Physics:'#14B8A6'};

/* ============ THEME / BRAND ============ */
function applyTheme(){const d=store.get('theme','light')==='dark';document.documentElement.dataset.theme=d?'dark':'light';themeBtn.textContent=d?'☀️':'🌙'}
function toggleTheme(){store.set('theme',store.get('theme','light')==='dark'?'light':'dark');applyTheme()}
function applyBrand(){const b=db.brand();document.documentElement.style.setProperty('--pri',b.pri);brandName.textContent=b.name;brandTag.textContent=b.tag;ftTag.textContent=b.tag;ftName.textContent=b.name;document.title=b.name;
 logoMark.innerHTML=`<img src="${b.logo||LOGO_ICON}" alt="${esc(b.name)} logo">`}

/* ============ ROUTER ============ */
function go(v){view=v;if(v!=='home'&&window.loadBanks)loadBanks();if(v!=='quiz')clearInterval(timerId);render();scrollTo(0,0)}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function uniq(a){return[...new Set(a.filter(Boolean))]}
const NAV=[['home','🏠'],['practice','✍️'],['exams','🎯'],['library','📚'],['progress','📈']];
function render(){applyBrand();const u=db.user();const items=[...NAV];if(u&&u.admin)items.push(['admin','⚙️']);
 nav.innerHTML=items.map(([i,e])=>`<button class="${view===i?'on':''}" onclick="go('${i}')">${e} ${t(i)}</button>`).join('');
 bnav.style.gridTemplateColumns=`repeat(${items.length},1fr)`;bnav.innerHTML=items.map(([i,e])=>`<button class="${view===i?'on':''}" onclick="go('${i}')"><span>${e}</span>${t(i)}</button>`).join('');
 userBtn.innerHTML=u?`<button class="iconbtn" onclick="logout()" title="${t('logout')}">👤 ${esc(u.name.split(' ')[0])}</button>`:`<button class="btn p sm" onclick="go('login')">${t('login')}</button>`;
 langSel.innerHTML=Object.entries(LANGS).filter(([k])=>T[k]||store.get('lang','en')===k).map(([k,v])=>`<option value="${k}" ${store.get('lang','en')===k?'selected':''}>${v}</option>`).join('');
 app.innerHTML=(V[view]||V.home)();reveal()}
function reveal(){const els=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('on'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.1});els.forEach(e=>io.observe(e))}

/* ============ VIEWS ============ */
const V={};
const ILLUS=`<svg class="illus" viewBox="0 0 400 340" aria-hidden="true">
 <defs><linearGradient id="gb" x1="0" x2="1"><stop offset="0" stop-color="#FFD86B"/><stop offset="1" stop-color="#F6A943"/></linearGradient><linearGradient id="gp" x1="0" x2="1"><stop offset="0" stop-color="#A98BFF"/><stop offset="1" stop-color="#7A5AF8"/></linearGradient><linearGradient id="gt" x1="0" x2="1"><stop offset="0" stop-color="#5EEAD4"/><stop offset="1" stop-color="#14B8A6"/></linearGradient></defs>
 <ellipse cx="200" cy="305" rx="150" ry="18" fill="rgba(0,0,0,.15)"/>
 <rect x="70" y="240" width="250" height="44" rx="10" fill="url(#gp)"/><rect x="80" y="250" width="230" height="8" rx="4" fill="rgba(255,255,255,.5)"/>
 <rect x="90" y="196" width="220" height="44" rx="10" fill="url(#gt)"/><rect x="100" y="206" width="200" height="8" rx="4" fill="rgba(255,255,255,.5)"/>
 <rect x="60" y="152" width="230" height="44" rx="10" fill="url(#gb)"/><rect x="70" y="162" width="210" height="8" rx="4" fill="rgba(255,255,255,.6)"/>
 <g transform="translate(300 90)"><circle r="12" fill="#fff"/><ellipse rx="52" ry="20" fill="none" stroke="#fff" stroke-width="4" opacity=".9"/><ellipse rx="52" ry="20" fill="none" stroke="#FFD86B" stroke-width="4" transform="rotate(60)"/><ellipse rx="52" ry="20" fill="none" stroke="#A7F3D0" stroke-width="4" transform="rotate(-60)"/></g>
 <g transform="translate(110 70)"><rect width="110" height="70" rx="16" fill="#fff"/><path d="M28 36l16 16 34-34" stroke="#16A34A" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
 <text x="40" y="120" font-size="34" fill="#fff" font-family="serif" opacity=".85">π</text><text x="330" y="190" font-size="30" fill="#fff" font-family="serif" opacity=".85">√x</text><text x="215" y="40" font-size="26" fill="#FFD86B" font-family="serif">x²</text>
</svg>`;
/* ===== Home: class chips and subject cards (counts refresh once the question banks load) ===== */
function homeTally(qs){const cls={},sets=new Map();for(const q of qs){cls[q.cls]=(cls[q.cls]||0)+1;const k=q.cls+'|'+q.subj;let o=sets.get(k);if(!o){o={c:q.cls,s:q.subj,n:0,ch:new Set()};sets.set(k,o)}o.n++;o.ch.add(q.chap)}return{cls,sets}}
function homeClsChips(qs){const T=homeTally(qs).cls;return Array.from({length:12},(_,i)=>i+1).map(c=>{const n=T['Class '+c]||0;
 if(!n&&c>=11&&window.banksReady)return `<button class="chip" onclick="go('more')" title="Class ${c} Physics and Biology are in Physics World and Biology World">Class ${c}<small>Physics · Bio</small></button>`;
 return `<button class="chip ${n?'':'off'}" onclick="pf={...pf,mode:'school',cls:'Class ${c}',subj:'',chap:''};go('practice')">Class ${c}<small>${n?n.toLocaleString('en-IN')+' Q':(window.banksReady?'soon':'…')}</small></button>`}).join('')}
function homeSubjTiles(qs){const all=[...homeTally(qs).sets.values()];const cn=c=>{const m=/^Class (\d+)$/.exec(c);return m?+m[1]:99};
 all.sort((a,b)=>cn(a.c)-cn(b.c)||(cn(a.c)<99?b.n-a.n:0));const SHOW=12;
 const tiles=all.map((o,k)=>{const[e,col]=sIco(o.s);return `<div class="card tile${k>=SHOW?' hx':''}" style="--c:${col}" onclick="pf={...pf,mode:'school',cls:'${esc(o.c)}',subj:'${esc(o.s)}',chap:''};go('practice')"><div class="ico">${e}</div><div><p class="eye" style="color:${col}">${esc(o.c)}</p><h3>${esc(o.s)}</h3></div><p class="dim small">${o.n.toLocaleString('en-IN')} questions · ${o.ch.size} chapters</p><div class="bar"><i style="width:${Math.min(100,o.n*2)}%"></i></div></div>`}).join('');
 return `<div class="grid hsubj" id="hSubj">${tiles}</div>${all.length>SHOW?`<div class="hmore"><button class="btn ghost sm" onclick="const g=document.getElementById('hSubj');const o=g.classList.toggle('open');this.textContent=o?'Show fewer subjects':'Show all ${all.length} subjects'">Show all ${all.length} subjects</button></div>`:''}`}
function homeNums(qs){const T=homeTally(qs);const g=(window.EDU_GAMES||[]).length;const m=typeof MOCKS!=='undefined'?MOCKS.length:0;const f=n=>n.toLocaleString('en-IN');
 return `<div><b>${f(qs.length)}${window.banksReady?'':'+'}</b><small>practice questions</small></div><div><b>${f(T.sets.size)}</b><small>subject sets</small></div><div><b>${g}</b><small>learning games</small></div><div><b>${m}</b><small>board mock tests</small></div>`}
function homeRefresh(){const n=document.getElementById('hNums');if(n)n.innerHTML=homeNums(db.qs());if(typeof view!=='undefined'&&view!=='home')return;const qs=db.qs(); /* speed: draw the two big home lists in separate short steps so taps are never kept waiting */setTimeout(function(){if(view!=='home')return;const a=document.getElementById('hCls');if(a)a.innerHTML=homeClsChips(qs);setTimeout(function(){if(view!=='home')return;const b=document.getElementById('hSubjWrap');if(b)b.innerHTML=homeSubjTiles(qs)},0)},0)}
V.home=()=>{const qs=db.qs(),b=db.brand(),u=db.user();const sets=uniq(qs.map(q=>q.cls+'|'+q.subj));
 const clsCount=c=>qs.filter(q=>q.cls==='Class '+c).length;
 return `<section class="hero">
  <div class="orb" style="width:260px;height:260px;right:-80px;bottom:-90px;background:rgba(255,255,255,.08)"></div><div class="orb" style="width:120px;height:120px;left:-40px;top:-40px;background:rgba(255,216,107,.18)"></div>
  <div style="position:relative"><p class="eye">${u?t('hello')+', '+esc(u.name.split(' ')[0])+' 👋':esc(b.name)}</p>
  <h1>${t('heroA')}<br>${t('heroB')}<br><em>${t('heroC')}</em></h1><p class="lead">${t('heroP')}</p>
  <div class="row"><button class="btn" onclick="go('practice')">✍️ ${t('start')}</button><button class="btn ghost" onclick="go('exams')">🎯 ${t('mock')}</button></div>
  <div class="hstats"><div><b>${qs.length}</b><small>questions</small></div><div><b>${sets.length}</b><small>subject sets</small></div><div><b>${db.lib().length}</b><small>chapter PDFs</small></div><div><b>${MOCKS.length}</b><small>board mocks</small></div></div></div>
  <img class="illus hlogo" src="${db.brand().logoFull||LOGO_FULL}" alt="${esc(b.name)} logo"></section>

 <section class="reveal"><div class="sechead"><div><p class="eye">How it works</p><h2>Four steps to better scores</h2></div></div><br>
  <div class="steps"><div><b>Choose</b><p>Class, subject, chapter and level</p></div><div><b>Practise</b><p>Timed or untimed, any number of questions</p></div><div><b>Analyse</b><p>Chapter-wise score and every explanation</p></div><div><b>Improve</b><p>Retry mistakes and track weak areas</p></div></div></section>

 <section class="reveal"><div class="sechead"><div><p class="eye">School</p><h2>Pick your class</h2><p>Free chapter-wise practice from Class 1 to Class 12, with an explanation for every answer.</p></div></div><div class="hnums" id="hNums">${homeNums(qs)}</div>
  <div class="chips" id="hCls">${homeClsChips(qs)}</div></section>

 <section class="reveal"><div class="sechead"><div><p class="eye">Available now</p><h2>Start with a subject</h2><p>School subjects first, then exam papers. Tap any card to practise chapter-wise.</p></div></div><br>
  <div id="hSubjWrap">${homeSubjTiles(qs)}</div></section>

 <section class="reveal card" style="background:linear-gradient(135deg,var(--t2),var(--t1))">
  <div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div style="font-size:3rem">🏆</div><div style="flex:1;min-width:220px"><p class="eye" style="color:var(--pur)">Board exam mocks</p><h3 style="font-size:1.35rem">CBSE objective sections, in the sample paper pattern</h3><p class="dim small">Timed, with the same mix of MCQs and Assertion–Reason questions as Section A of the official sample papers.</p></div></div>
  <div class="mockrow">${MOCKS.map(m=>{const n=Object.values(m.plan).reduce((a,b)=>a+b,0);return `<button class="btn ghost sm" onclick="startMock('${m.id}')"><b>${esc(m.name.replace('CBSE ','').replace(' – Objective section',''))}</b><small>${n} Q · ${m.mins} min</small></button>`}).join('')}</div></section>
 ${offPapersHTML()}`};

function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function pool(){return db.qs().filter(q=>(!pf.cls||q.cls===pf.cls)&&(!pf.subj||q.subj===pf.subj)&&(!pf.chap||q.chap===pf.chap)&&(!pf.diff||q.diff===pf.diff))}
function runTimer(){clearInterval(timerId);if(!quiz.end)return;const tick=()=>{const el=document.getElementById('timer');const left=quiz.end-Date.now();if(left<=0){finish();return}if(el){el.textContent='⏱ '+Math.floor(left/60000)+':'+String(Math.floor(left/1000)%60).padStart(2,'0');if(left<60000)el.style.background='#FEE2E2'}};tick();timerId=setInterval(tick,1000)}
function startQuiz(list,label,opts={}){let p=list||pool();if(!p.length){alert(t('noQ'));return}
 const n=list?p.length:Math.min(pf.num,p.length);const mins=opts.mins??(list?0:pf.time);
 const lab=label||(pf.mode==='exam'?[pf.exam,pf.subj]:[pf.cls,pf.subj,pf.chap]).filter(Boolean).join(' · ')||'Mixed practice';
 quiz={items:list&&opts.keep?p:shuffle(p).slice(0,n),ans:{},marked:{},i:0,end:mins?Date.now()+mins*60000:0,start:Date.now(),label:lab,done:false,note:opts.note};
 go('quiz');runTimer()}
function startMock(id){const m=MOCKS.find(x=>x.id===id);const all=db.qs().filter(q=>q.cls===m.cls&&q.subj===m.subj);let items=[],short=[];
 Object.entries(m.plan).forEach(([sec,n])=>{const f=sec==='AR'?q=>q.type==='Assertion–Reason':sec==='CASE'?q=>/Case-based|Source-based/.test(q.type||''):sec==='MCQ'?q=>!/Assertion|Case|Source|Picture/.test(q.type||''):q=>q.sec===sec;const p=shuffle(all.filter(f));if(p.length<n)short.push(sec+' ('+p.length+'/'+n+')');items.push(...p.slice(0,n))});
 if(short.length)alert('Not enough questions yet: '+short.join(', ')+'. Add more in Admin.');if(!items.length)return;
 startQuiz(items,m.name,{mins:m.mins,keep:true,note:m.note})}
V.quiz=()=>{if(!quiz)return V.practice();if(quiz.done)return V.result();const q=quiz.items[quiz.i],N=quiz.items.length,bm=db.bm();const ansN=Object.keys(quiz.ans).length;
 return `<div class="qwrap"><div class="card">
  <div class="qtop"><div><p class="eye">${esc(quiz.label)}</p><b style="font-family:var(--d)">Question ${quiz.i+1} <span class="dim">/ ${N}</span></b></div>${quiz.end?`<span class="timer" id="timer">⏱</span>`:`<span class="pill t">${t('untimed')}</span>`}</div>
  <div class="bar" style="margin:12px 0"><i style="width:${ansN/N*100}%"></i></div>
  ${quiz.note&&quiz.i===0?`<div class="notice small">${quiz.note}</div>`:''}
  <div class="small">${q.sec?`<span class="pill" style="border-color:${SEC[q.sec]||'var(--line)'};color:${SEC[q.sec]||'var(--dim)'}">${q.sec}</span>`:''}<span class="pill">${esc(q.chap)}</span><span class="pill p">${t(q.diff)}</span>${q.type?'<span class="pill t">'+q.type+'</span>':''}<span class="tag ${q.status.startsWith('Draft')?'warn':'ok'}">${esc(q.status)}</span></div>
  <div class="qq">${q.q}</div>
  ${q.o.map((o,k)=>`<button class="opt ${quiz.ans[q.id]===k?'sel':''}" onclick="pick(${k})"><span class="L">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}
  <div class="row" style="margin-top:14px"><button class="btn ghost" style="flex:0" onclick="mv(-1)" ${quiz.i?'':'disabled'}>← ${t('prev')}</button>
   <button class="btn ghost sm" style="flex:0" onclick="toggleMark()">${quiz.marked[q.id]?'🟣':'⚪'} ${t('mark')}</button>
   <button class="btn ghost sm" style="flex:0" onclick="toggleBm('${q.id}')">${bm.includes(q.id)?'★':'☆'} ${t('bookmark')}</button><span style="flex:1"></span>
   ${quiz.i<N-1?`<button class="btn p" style="flex:0" onclick="mv(1)">${t('next')} →</button>`:`<button class="btn" style="flex:0" onclick="finish()">✅ ${t('submit')}</button>`}</div></div>
 <div class="card"><p class="eye">Question palette</p><br><div class="pal">${quiz.items.map((x,k)=>`<button class="${quiz.marked[x.id]?'m':x.id in quiz.ans?'a':''} ${k===quiz.i?'cur':''}" onclick="quiz.i=${k};render()">${k+1}</button>`).join('')}</div>
  <div class="legend"><span style="--c:var(--teal)">Answered</span><span style="--c:var(--pur)">Marked</span><span style="--c:var(--line)">Not answered</span></div><br>
  <p class="small dim">${ansN} of ${N} answered</p><br><button class="btn" style="width:100%;justify-content:center" onclick="finish()">✅ ${t('submit')}</button></div></div>`};
function pick(k){const id=quiz.items[quiz.i].id;if(quiz.ans[id]===k)delete quiz.ans[id];else quiz.ans[id]=k;render()}
function mv(d){quiz.i=Math.max(0,Math.min(quiz.items.length-1,quiz.i+d));render()}
function toggleMark(){const id=quiz.items[quiz.i].id;quiz.marked[id]=!quiz.marked[id];render()}
function toggleBm(id){let b=db.bm();b=b.includes(id)?b.filter(x=>x!==id):[...b,id];store.set('bm',b);render()}
function finish(){clearInterval(timerId);if(!quiz||quiz.done)return;quiz.done=true;const r=quiz.items.map(q=>({id:q.id,chap:q.chap,subj:q.subj,ok:quiz.ans[q.id]===q.a,skip:!(q.id in quiz.ans)}));
 const a=db.attempts();a.unshift({at:Date.now(),label:quiz.label,secs:Math.round((Date.now()-quiz.start)/1000),r});store.set('attempts',a.slice(0,200));render();scrollTo(0,0)}
V.result=()=>{const it=quiz.items,ok=it.filter(q=>quiz.ans[q.id]===q.a).length,sk=it.filter(q=>!(q.id in quiz.ans)).length,wr=it.length-ok-sk,pct=Math.round(ok/it.length*100);
 const byCh={};it.forEach(q=>{byCh[q.chap]=byCh[q.chap]||[0,0];byCh[q.chap][1]++;if(quiz.ans[q.id]===q.a)byCh[q.chap][0]++});
 const wrong=it.filter(q=>quiz.ans[q.id]!==q.a);const secs=Math.round((Date.now()-quiz.start)/1000);
 const msg=pct>=85?['🌟','Outstanding work!']:pct>=60?['💪','Good going — keep it up!']:pct>=40?['📘','Nice effort. Review the explanations below.']:['🌱','Every attempt builds the base. Retry your mistakes.'];
 return `<section class="res"><div class="ring" style="--v:${pct}"><span>${pct}%</span></div><div><p class="eye" style="color:#CFE4FF">${esc(quiz.label)}</p><h2>${msg[0]} ${msg[1]}</h2><p style="margin-top:6px">${t('score')}: <b>${ok} / ${it.length}</b> · Time ${Math.floor(secs/60)}m ${secs%60}s</p>
  <div class="row" style="margin-top:16px">${wrong.length?`<button class="btn" style="flex:0" onclick='startQuiz(db.qs().filter(q=>${JSON.stringify(wrong.map(q=>q.id))}.includes(q.id)),"Mistake practice")'>🔁 ${t('retry')}</button>`:''}<button class="btn ghost" style="flex:0;background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.4)" onclick="go('practice')">New quiz</button></div></div></section>
 <div class="g4"><div class="card stat" style="--c:var(--ok)"><b>${ok}</b><small>Correct</small></div><div class="card stat" style="--c:var(--bad)"><b>${wr}</b><small>Wrong</small></div><div class="card stat" style="--c:var(--dim)"><b>${sk}</b><small>Skipped</small></div><div class="card stat" style="--c:var(--pur)"><b>${Math.round(secs/it.length)}s</b><small>Avg per question</small></div></div>
 <div class="card"><p class="eye">Chapter-wise performance</p>${Object.entries(byCh).map(([c,[a,b]])=>`<div class="hb"><span>${esc(c)}</span><div class="bar"><i style="width:${a/b*100}%;${a/b<.5?'background:var(--bad)':''}"></i></div><em>${a}/${b}</em></div>`).join('')}</div>
 <div><p class="eye">${t('review')}</p>${it.map((q,n)=>{const st=quiz.ans[q.id]===q.a?['✅','ok']:!(q.id in quiz.ans)?['⏭️','']:['❌','nc'];return `<div class="card" style="margin:12px 0"><div class="row between"><b style="flex:0 0 auto">${st[0]} Q${n+1}</b><span class="tag ${st[1]}" style="flex:0 0 auto">${esc(q.chap)}</span></div><div class="qq" style="font-size:1.05rem">${q.q}</div>${q.o.map((o,k)=>`<div class="opt ${k===q.a?'right':quiz.ans[q.id]===k?'wrong':''}" style="cursor:default"><span class="L">${'ABCD'[k]}</span><span>${o}</span></div>`).join('')}<div class="notice t small"><b>Explanation:</b> ${q.ex}</div></div>`}).join('')}</div>`};

V.library=()=>{const l=db.lib();return `${offPapersHTML()}<br><div class="sechead"><div><p class="eye">Library</p><h2>Chapter PDFs</h2><p>Linked from your Google Drive. A file opens if you are signed in to a Google account that can view it.</p></div></div>
 <div class="grid">${l.map(x=>{const[e,col]=sIco(x.subj);return `<div class="card tile" style="--c:${col}"><div class="row between"><div class="ico" style="flex:0 0 48px">${x.title.match(/SQP|sample/i)?'📝':e}</div><span class="pill" style="flex:0 0 auto">${esc(x.cls)}</span></div><h3>${esc(x.title)}</h3><p class="dim small">${esc(x.subj)} · ${esc(x.src||'')}</p><a class="btn ghost sm" style="align-self:flex-start" href="${esc(x.url)}" target="_blank" rel="noopener">📄 Open PDF ↗</a></div>`}).join('')}</div>`};
V.progress=()=>{const a=db.attempts();if(!a.length)return `<div class="card" style="text-align:center;padding:40px"><div style="font-size:3rem">📈</div><h2>No attempts yet</h2><p class="dim">Take your first quiz and your progress will appear here.</p><br><button class="btn" onclick="go('practice')">${t('start')}</button></div>`;
 const ch={};a.forEach(x=>x.r.forEach(r=>{ch[r.chap]=ch[r.chap]||[0,0];ch[r.chap][1]++;if(r.ok)ch[r.chap][0]++}));
 const weak=Object.entries(ch).map(([c,[o,n]])=>[c,o/n,n]).sort((x,y)=>x[1]-y[1]);const bm=db.qs().filter(q=>db.bm().includes(q.id));
 const avg=Math.round(a.reduce((s,x)=>s+x.r.filter(r=>r.ok).length/x.r.length,0)/a.length*100);const tot=a.reduce((s,x)=>s+x.r.length,0);
 return `<div class="sechead"><div><p class="eye">${t('progress')}</p><h2>Your learning journey</h2></div></div>
 <div class="g4"><div class="card stat" style="--c:var(--pri)"><b>${a.length}</b><small>Quizzes taken</small></div><div class="card stat" style="--c:var(--teal)"><b>${avg}%</b><small>Average score</small></div><div class="card stat" style="--c:var(--pur)"><b>${tot}</b><small>Questions attempted</small></div><div class="card stat" style="--c:#E0A106"><b>${bm.length}</b><small>Bookmarked</small></div></div>
 ${bm.length?`<button class="btn p" style="align-self:flex-start" onclick='startQuiz(db.qs().filter(q=>db.bm().includes(q.id)),"Bookmarked questions")'>★ Practise bookmarked questions</button>`:''}
 <div class="card"><p class="eye">Areas for improvement (weakest first)</p>${weak.map(([c,p,n])=>`<div class="hb"><span>${esc(c)} <small class="dim">(${n})</small></span><div class="bar"><i style="width:${p*100}%;${p<.5?'background:var(--bad)':''}"></i></div><em>${Math.round(p*100)}%</em></div>`).join('')}</div>
 <div class="card tbl"><p class="eye">History</p><table><tr><th>Date</th><th>Quiz</th><th>Score</th><th>Time</th></tr>${a.slice(0,30).map(x=>`<tr><td>${new Date(x.at).toLocaleString()}</td><td>${esc(x.label)}</td><td><b>${x.r.filter(r=>r.ok).length}/${x.r.length}</b></td><td>${Math.floor(x.secs/60)}m ${x.secs%60}s</td></tr>`).join('')}</table></div>`};

/* ============ AUTH (local dev mode) ============ */
V.login=()=>`<div class="card" style="max-width:520px;margin:0 auto;width:100%"><div style="text-align:center"><img src="${db.brand().logoFull||LOGO_FULL}" alt="logo" style="width:150px;border-radius:22px;box-shadow:0 12px 30px rgba(10,30,80,.35);margin-bottom:10px"><h2>Welcome to ${esc(db.brand().name)}</h2><p class="dim">Log in to save your progress</p></div><br>
 <div class="notice small"><b>Local development mode.</b> This is not real sign-in. Accounts stay in this browser only. Email verification and Google sign-in are <b>not configured</b> yet (see Admin → Integrations).</div>
 <label>Name</label><input id="lName" autocomplete="name"><label>Class or exam goal</label><input id="lGoal" placeholder="e.g. Class 9 CBSE / NEET">
 <label>Preferred language</label><select id="lLang">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${store.get('lang','en')===k?'selected':''}>${v}</option>`).join('')}</select>
 <label style="display:flex;gap:8px;align-items:flex-start;font-weight:600"><input type="checkbox" id="lMinor" style="width:auto;margin-top:3px"> I am under 18, and a parent or guardian has agreed to my using this platform.</label>
 <label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="lAdmin" style="width:auto" onchange="pinBox.classList.toggle('hide',!this.checked)"> Log in as admin (teacher)</label>
 <div id="pinBox" class="hide"><label>Admin PIN</label><input id="lPin" type="password"></div>
 <br><button class="btn p" style="width:100%;justify-content:center" onclick="doLogin()">Continue →</button>
 <p class="small dim" style="text-align:center;margin-top:10px">We store only your name, goal and language. There are no phone numbers or addresses.</p></div>`;
function doLogin(){const n=lName.value.trim();if(!n)return alert('Please enter your name');const adm=lAdmin.checked;if(adm&&!pinOk(lPin.value))return alert('Wrong admin PIN');
 store.set('user',{name:n,goal:lGoal.value,lang:lLang.value,minor:lMinor.checked,admin:adm});store.set('lang',lLang.value);go(adm?'admin':'home')}
function logout(){if(confirm('Log out?')){store.set('user',null);go('home')}}

/* ============ ADMIN ============ */
let aTab='questions',editId=null;
V.admin=()=>{const u=db.user();if(!u||!u.admin)return V.login();
 const tabs=['questions','branding','library','exams','integrations'];
 return `<h2>${t('admin')}</h2><div class="row" style="margin-bottom:12px">${tabs.map(x=>`<button class="btn ${aTab===x?'':'ghost'}" style="flex:0" onclick="aTab='${x}';render()">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div>`+A[aTab]()};
const A={};
A.questions=()=>{const qs=db.qs(),e=qs.find(q=>q.id===editId)||{cls:'',subj:'',chap:'',diff:'std',q:'',o:['','','',''],a:0,ex:'',status:'Draft – needs teacher review',src:'',lang:'en'};
 return `<div class="card"><h3>${editId?'Edit question':'Add question'}</h3>
 <div class="row"><div><label>Class / Exam</label><input id="eCls" value="${esc(e.cls)}"></div><div><label>Subject</label><input id="eSubj" value="${esc(e.subj)}"></div><div><label>Chapter</label><input id="eChap" value="${esc(e.chap)}"></div><div><label>Section (for mocks)</label><input id="eSec" value="${esc(e.sec||'')}" placeholder="Biology / Chemistry / Physics"></div></div>
 <div class="row"><div><label>Difficulty</label><select id="eDiff">${['easy','std','adv'].map(d=>`<option ${e.diff===d?'selected':''}>${d}</option>`).join('')}</select></div><div><label>Language</label><select id="eLang">${Object.keys(LANGS).map(k=>`<option ${e.lang===k?'selected':''} value="${k}">${LANGS[k]}</option>`).join('')}</select></div>
 <div><label>Review status</label><select id="eStat">${['Draft – needs teacher review','Reviewed','Verified against source'].map(s=>`<option ${e.status===s?'selected':''}>${s}</option>`).join('')}</select></div></div>
 <label>Question (HTML is allowed for maths, e.g. x&lt;sup&gt;2&lt;/sup&gt;, √, ÷)</label><textarea id="eQ" rows="2">${esc(e.q)}</textarea>
 ${[0,1,2,3].map(k=>`<div class="row"><div><label>Option ${'ABCD'[k]}</label><input id="eO${k}" value="${esc(e.o[k]||'')}"></div><div style="flex:0 0 90px"><label>Correct</label><input type="radio" name="eA" value="${k}" ${e.a===k?'checked':''} style="width:auto"></div></div>`).join('')}
 <label>Explanation</label><textarea id="eEx" rows="2">${esc(e.ex)}</textarea><label>Source / reference</label><input id="eSrc" value="${esc(e.src)}">
 <br><br><button class="btn" onclick="saveQ()">Save</button> ${editId?`<button class="btn ghost" onclick="editId=null;render()">Cancel</button>`:''}</div>
 <div class="card" style="margin-top:14px"><div class="row"><h3 style="margin:0">Question bank (${qs.length})</h3><button class="btn ghost sm" style="flex:0" onclick="exportQs()">Export JSON</button><label class="btn ghost sm" style="flex:0;margin:0;color:var(--ink)">Import JSON<input type="file" accept=".json" class="hide" onchange="importQs(this)"></label><button class="btn red sm" style="flex:0" onclick="if(confirm('Reset to the starter bank?')){db.saveQs([...SEED,...SEED2,...SEED3,...SEED4,...SEED5,...SEED6,...SEED7,...SEED8,...SEED9,...SEED10,...SEED11,...SEED12,...SEED13,...SEED14,...SEED15,...SEED16,...SEED17,...SEED18]);render()}">Reset</button></div>
 <input placeholder="Search…" oninput="filterTbl(this.value)" style="margin:10px 0"><table id="qTbl"><tr><th>Question</th><th>Class/Subject/Chapter</th><th>Status</th><th></th></tr>${qs.map(q=>`<tr><td>${q.q}</td><td>${esc(q.cls)} · ${esc(q.subj)}<br><small>${esc(q.chap)} · ${q.diff}</small></td><td><span class="tag ${q.status.startsWith('Draft')?'warn':'ok'}">${esc(q.status)}</span></td><td style="white-space:nowrap"><button class="btn sm" onclick="editId='${q.id}';render();scrollTo(0,0)">Edit</button> <button class="btn red sm" onclick="delQ('${q.id}')">✕</button></td></tr>`).join('')}</table></div>`};
function saveQ(){const o=[0,1,2,3].map(k=>document.getElementById('eO'+k).value.trim());const a=document.querySelector('input[name=eA]:checked');
 if(!eQ.value.trim()||o.some(x=>!x)||!a)return alert('Fill the question, all 4 options, and mark the correct answer.');
 const q={id:editId||'q'+Date.now(),cls:eCls.value.trim(),subj:eSubj.value.trim(),chap:eChap.value.trim(),sec:eSec.value.trim(),diff:eDiff.value,lang:eLang.value,q:eQ.value.trim(),o,a:+a.value,ex:eEx.value.trim(),status:eStat.value,src:eSrc.value.trim()};
 const qs=db.qs().filter(x=>x.id!==q.id);qs.unshift(q);db.saveQs(qs);editId=null;render()}
function delQ(id){if(confirm('Delete this question?')){db.saveQs(db.qs().filter(q=>q.id!==id));render()}}
function filterTbl(s){s=s.toLowerCase();[...qTbl.rows].slice(1).forEach(r=>r.style.display=r.textContent.toLowerCase().includes(s)?'':'none')}
function exportQs(){dl('eduverse-questions.json',JSON.stringify(db.qs(),null,1))}
function importQs(inp){const f=inp.files[0];if(!f)return;f.text().then(tx=>{try{const arr=JSON.parse(tx);if(!Array.isArray(arr))throw 0;const ok=arr.filter(q=>q.q&&Array.isArray(q.o)&&q.o.length>=2&&Number.isInteger(q.a));
 db.saveQs([...ok.map(q=>({id:q.id||'q'+Math.random().toString(36).slice(2),status:'Draft – needs teacher review',diff:'std',lang:'en',ex:'',src:'',...q})),...db.qs()]);alert(ok.length+' questions imported');render()}catch(e){alert('Invalid JSON file')}})}
A.branding=()=>{const b=db.brand();return `<div class="card"><h3>Branding</h3><div class="notice">Your official logo is installed. Upload a new file below only if you want to replace it.</div>
 <label>Platform name</label><input id="bName" value="${esc(b.name)}"><label>Tagline</label><input id="bTag" value="${esc(b.tag)}">
 <label>Primary colour</label><div class="row"><input type="color" id="bPri" value="${b.pri}" style="flex:0 0 70px;height:40px"><div class="pal">${['#2f8fe8','#0ea5e9','#7a5af8','#14b8a6','#1d4ed8','#e0a106'].map(c=>`<button style="background:${c}" onclick="bPri.value='${c}'" aria-label="${c}"></button>`).join('')}</div></div>
 <label>Header logo / favicon (square works best, PNG/JPG under 300 KB). Your Saurabh's Eduverse logo is already in use</label><input type="file" accept="image/*" id="bLogo">
 <br><br><button class="btn" onclick="saveBrand()">Save branding</button> <button class="btn ghost" onclick="store.set('brand',undefined);mem.brand=undefined;localStorage.removeItem('se_brand');delete mem.brand;render()">Restore defaults</button>
 <h3 style="margin-top:18px">Admin PIN (dev mode)</h3><input id="newPin" type="password" placeholder="New PIN"><br><br><button class="btn ghost" onclick="if(newPin.value.length>=4){store.set('pin',newPin.value);alert('PIN updated')}">Update PIN</button></div>`};
function saveBrand(){const b={...db.brand(),name:bName.value,tag:bTag.value,pri:bPri.value};const f=bLogo.files[0];
 const fin=()=>{store.set('brand',b);setFav(b.logo);render()};if(f){if(f.size>300000)return alert('Logo is too large');const r=new FileReader();r.onload=()=>{b.logo=r.result;fin()};r.readAsDataURL(f)}else fin()}
function setFav(src){let l=document.querySelector('link[rel=icon]');if(!l){l=document.createElement('link');l.rel='icon';document.head.appendChild(l)}if(src)l.href=src}
A.library=()=>`<div class="card"><h3>Chapter library</h3><p style="color:var(--muted)">Rename chapters to their real NCERT titles and add more Drive links (Classes 1–12, any subject).</p>
 <table>${db.lib().map((l,i)=>`<tr><td><input value="${esc(l.cls)}" onchange="libEdit(${i},'cls',this.value)"></td><td><input value="${esc(l.subj)}" onchange="libEdit(${i},'subj',this.value)"></td><td><input value="${esc(l.title)}" onchange="libEdit(${i},'title',this.value)"></td><td><button class="btn red sm" onclick="libDel(${i})">✕</button></td></tr>`).join('')}</table>
 <h3 style="margin-top:14px">Add a file</h3><div class="row"><input id="nlC" placeholder="Class"><input id="nlS" placeholder="Subject"><input id="nlT" placeholder="Chapter title"></div><input id="nlU" placeholder="Google Drive share link" style="margin-top:8px"><br><br><button class="btn" onclick="libAdd()">Add</button></div>`;
function libEdit(i,k,v){const l=db.lib();l[i][k]=v;db.saveLib(l)}
function libDel(i){const l=db.lib();l.splice(i,1);db.saveLib(l);render()}
function libAdd(){if(!/^https:\/\//.test(nlU.value))return alert('Paste a valid https link');const l=db.lib();l.push({id:'f'+Date.now(),cls:nlC.value,subj:nlS.value,title:nlT.value,url:nlU.value,src:'Admin'});db.saveLib(l);render()}
A.exams=()=>`<div class="card"><h3>Exams</h3><p style="color:var(--muted)">Mark a pattern "Verified" only after checking the latest official notification.</p><table>${db.exams().map((e,i)=>`<tr><td><b>${esc(e.name)}</b><br><small>${esc(e.cat)} · ${esc(e.body)}</small></td><td><select onchange="exEdit(${i},this.value)">${['Not yet verified','Verified'].map(s=>`<option ${e.pattern===s?'selected':''}>${s}</option>`).join('')}</select></td></tr>`).join('')}</table>
 <h3 style="margin-top:14px">Add exam</h3><div class="row"><input id="neN" placeholder="Name"><select id="neC"><option>Board exam</option><option>Indian entrance</option><option>Government</option><option>International</option></select><input id="neB" placeholder="Conducting body"></div><input id="neU" placeholder="Official URL" style="margin-top:8px"><br><br><button class="btn" onclick="exAdd()">Add</button></div>`;
function exEdit(i,v){const e=db.exams();e[i].pattern=v;db.saveExams(e)}
function exAdd(){if(!neN.value)return;const e=db.exams();e.push({name:neN.value,cat:neC.value,body:neB.value,url:neU.value,pattern:'Not yet verified'});db.saveExams(e);render()}
A.integrations=()=>`<div class="card"><h3>Integrations</h3><table>
 <tr><td>Email + password, verification, forgot password</td><td><span class="tag nc">Not configured</span></td><td>Needs a backend. Recommended: Supabase Auth or Firebase Auth. Create a project, enable Email provider, add the URL/key to config.</td></tr>
 <tr><td>Mobile OTP</td><td><span class="tag nc">Not configured</span></td><td>Needs an SMS provider (e.g. MSG91, Twilio) with DLT registration in India, connected through Firebase/Supabase phone auth.</td></tr>
 <tr><td>Google sign-in</td><td><span class="tag nc">Not configured</span></td><td>Create an OAuth client in Google Cloud Console → enable the Google provider in your auth service.</td></tr>
 <tr><td>Cloud database (shared questions & progress)</td><td><span class="tag nc">Not configured</span></td><td>Data is currently saved in this browser only. Move it to a Supabase/Firebase database before launch.</td></tr>
 <tr><td>AI question generation</td><td><span class="tag nc">Not configured</span></td><td>Generated questions must stay "Draft" until a teacher reviews them.</td></tr>
 <tr><td>Google Drive library</td><td><span class="tag ok">Linked (view links)</span></td><td>15 files linked. Share the folder as "Anyone with the link – Viewer" only when you decide to go live.</td></tr></table></div>`;


/* ============ CATALOG: classes, subjects, exam categories, states ============ */
const STREAMS={Science:['Physics','Chemistry','Biology','Mathematics'],Commerce:['Accountancy','Business Studies','Economics','Mathematics'],Humanities:['History','Geography','Political Science','Economics','Psychology','Sociology']};
const COMMON1112=['English','Hindi','Computer Science','Physical Education'];
function subjectsFor(c,stream){const n=+String(c).replace(/\D/g,'');if(!n)return[];
 if(n<=2)return['English','Hindi','Mathematics','EVS (The World Around Us)'];
 if(n<=5)return['English','Hindi','Mathematics','EVS (The World Around Us)','Gujarati'];
 if(n<=8)return['English','Hindi','Sanskrit','Gujarati','Mathematics','Science','Social Science'];
 if(n<=10)return['English','Hindi','Sanskrit','Gujarati','Mathematics','Science','Social Science','Information Technology'];
 return stream?[...STREAMS[stream],...COMMON1112]:uniq([...STREAMS.Science,...STREAMS.Commerce,...STREAMS.Humanities,...COMMON1112])}
Object.assign(SUBJ,{Hindi:['🪔','#EA580C'],Sanskrit:['🕉️','#B45309'],Gujarati:['✍️','#C026D3'],'EVS (The World Around Us)':['🌱','#16A34A'],'Information Technology':['💻','#0891B2'],'Computer Science':['💻','#0891B2'],Accountancy:['📒','#4F46E5'],'Business Studies':['💼','#9333EA'],Economics:['📊','#0D9488'],History:['🏺','#B45309'],Geography:['🗺️','#059669'],'Political Science':['⚖️','#7C3AED'],Psychology:['🧠','#DB2777'],Sociology:['👥','#2563EB'],'Physical Education':['🏃','#DC2626']});

/* Exam categories (official conducting body and site). Patterns stay "not yet verified" until checked. */
const XCAT={
 'SSC':{ico:'🏢',col:'#2F8FE8',body:'Staff Selection Commission',url:'https://ssc.gov.in',exams:['SSC CGL','SSC CHSL','SSC MTS & Havaldar','SSC GD Constable','SSC CPO (SI in Delhi Police & CAPFs)','SSC JE','SSC Stenographer Grade C & D','SSC Selection Post','SSC JHT','Delhi Police Constable','Delhi Police Head Constable']},
 'RRB (Railways)':{ico:'🚆',col:'#DC2626',body:'Railway Recruitment Boards',url:'https://indianrailways.gov.in',note:'Apply through your chosen regional RRB website.',exams:['RRB NTPC (Graduate)','RRB NTPC (Undergraduate)','RRB Group D (Level 1)','RRB ALP','RRB Technician','RRB JE','RRB Paramedical','RRB Ministerial & Isolated','RPF Constable','RPF SI']},
 'UPSC':{ico:'🏛️',col:'#7A5AF8',body:'Union Public Service Commission',url:'https://upsc.gov.in',exams:['UPSC Civil Services (IAS/IPS/IFS)','UPSC NDA & NA','UPSC CDS','UPSC CAPF (AC)','UPSC Engineering Services (ESE)','UPSC Combined Medical Services','UPSC IES/ISS','UPSC Indian Forest Service','UPSC Combined Geo-Scientist','UPSC EPFO']},
 'State PSC':{ico:'🗺️',col:'#14B8A6',body:'State Public Service Commissions',url:'',exams:[]},
 'Defence':{ico:'🎖️',col:'#4D7C0F',body:'UPSC / Armed Forces',url:'https://upsc.gov.in',exams:['UPSC NDA & NA','UPSC CDS','AFCAT','UPSC CAPF (AC)','Agniveer (Army)','Agniveer Vayu','Agniveer Navy','Indian Navy INET','Indian Coast Guard Navik / Yantrik','Territorial Army']},
 'Banking & Insurance':{ico:'🏦',col:'#0891B2',body:'IBPS / SBI / RBI / insurers',url:'https://www.ibps.in',exams:['IBPS PO','IBPS Clerk','IBPS SO','IBPS RRB PO & Office Assistant','SBI PO','SBI Clerk','RBI Grade B','RBI Assistant','NABARD Grade A','LIC AAO','LIC ADO','NIACL AO']},
 'Teaching':{ico:'👩‍🏫',col:'#C026D3',body:'CBSE / NTA / state boards',url:'https://ctet.nic.in',note:'State TETs are run by each state; check your state education department.',exams:['CTET Paper 1 (Class 1–5)','CTET Paper 2 (Class 6–8)','UGC NET','CSIR NET','KVS (PRT/TGT/PGT)','NVS (TGT/PGT)','DSSSB Teacher','Gujarat TET / TAT','REET (Rajasthan)','UPTET','Bihar STET / BPSC TRE','MAHA TET','HTET (Haryana)','PSTET (Punjab)','KTET (Kerala)','TNTET','CG TET','MP TET (Varg 1/2/3)']},
 'Management (MBA)':{ico:'💼',col:'#9333EA',body:'IIMs and others',url:'https://iimcat.ac.in',exams:['CAT','XAT','CMAT','MAT','SNAP','NMAT','GMAT','MAH MBA CET']},
 'Law':{ico:'⚖️',col:'#7C3AED',body:'Consortium of NLUs and others',url:'https://consortiumofnlus.ac.in',exams:['CLAT UG','CLAT PG','AILET','MH CET Law']},
 'Engineering':{ico:'⚙️',col:'#EA580C',body:'NTA, IITs and state bodies',url:'https://jeemain.nta.nic.in',exams:['JEE Main','JEE Advanced','BITSAT','VITEEE','MHT CET','GUJCET','KCET','WBJEE','COMEDK UGET','GATE']},
 'Medical':{ico:'🩺',col:'#16A34A',body:'NTA, NBEMS and AIIMS',url:'https://neet.nta.nic.in',exams:['NEET UG','NEET PG','INI-CET','AIIMS B.Sc Nursing']},
 'Science & Research':{ico:'🔭',col:'#0EA5E9',body:'NISER, IISERs, IITs and NTA',url:'',exams:['NEST','IISER Aptitude Test','IIT JAM','CUET UG','CUET PG']},
 'Commerce & Professional':{ico:'📒',col:'#4F46E5',body:'ICAI / ICSI / ICMAI',url:'https://www.icai.org',exams:['CA Foundation','CS Executive Entrance (CSEET)','CMA Foundation']},
 'Design & Architecture':{ico:'🎨',col:'#DB2777',body:'NID, NIFT, IITs, CoA',url:'',exams:['NID DAT','NIFT Entrance','UCEED','CEED','NATA']},
 'School-level & Olympiads':{ico:'🏅',col:'#E0A106',body:'NVS, NTA, HBCSE and others',url:'',exams:['JNVST (Navodaya Class 6)','AISSEE (Sainik School)','NMMS Scholarship','IOQM (Maths Olympiad)','NSEP / NSEC / NSEB (Science Olympiads)','NSO','IMO']},
 'International':{ico:'🌐',col:'#0EA5E9',body:'International test bodies',url:'',exams:['IELTS','TOEFL','SAT','ACT','GRE','GMAT','PTE Academic','Duolingo English Test']}
};
/* State PSCs: names as listed on Wikipedia "Public service commissions in India". Website links: verify before relying on them. */
const STATES=[
 ['Andhra Pradesh','Andhra Pradesh Public Service Commission','APPSC','https://psc.ap.gov.in',['APPSC Group 1','APPSC Group 2']],
 ['Arunachal Pradesh','Arunachal Pradesh Public Service Commission','APPSC (Arunachal)','https://appsc.gov.in',['APPSC Combined Competitive Exam']],
 ['Assam','Assam Public Service Commission','APSC','https://apsc.nic.in',['APSC Combined Competitive Exam (CCE)']],
 ['Bihar','Bihar Public Service Commission','BPSC','https://bpsc.bihar.gov.in',['BPSC Combined Competitive Exam (CCE)','BPSC Teacher (TRE)']],
 ['Chhattisgarh','Chhattisgarh Public Service Commission','CGPSC','https://psc.cg.gov.in',['CGPSC State Service Exam']],
 ['Goa','Goa Public Service Commission','GPSC (Goa)','https://gpsc.goa.gov.in',['Goa PSC Recruitment Exams']],
 ['Gujarat','Gujarat Public Service Commission','GPSC','https://gpsc.gujarat.gov.in',['GPSC Class 1 & 2 (Civil Services)','GPSC DySO / Nayab Mamlatdar']],
 ['Haryana','Haryana Public Service Commission','HPSC','https://hpsc.gov.in',['HPSC HCS (Executive Branch)']],
 ['Himachal Pradesh','Himachal Pradesh Public Service Commission','HPPSC','https://hppsc.hp.gov.in',['HPPSC HPAS']],
 ['Jammu and Kashmir','Jammu and Kashmir Public Service Commission','JKPSC','https://jkpsc.nic.in',['JKPSC Combined Competitive Exam (CCE)']],
 ['Jharkhand','Jharkhand Public Service Commission','JPSC','https://www.jpsc.gov.in',['JPSC Combined Civil Services Exam']],
 ['Karnataka','Karnataka Public Service Commission','KPSC','https://kpsc.kar.nic.in',['KPSC KAS (Gazetted Probationers)']],
 ['Kerala','Kerala Public Service Commission','Kerala PSC','https://www.keralapsc.gov.in',['Kerala Administrative Service (KAS)','Kerala PSC LDC / LGS']],
 ['Madhya Pradesh','Madhya Pradesh Public Service Commission','MPPSC','https://mppsc.mp.gov.in',['MPPSC State Service Exam']],
 ['Maharashtra','Maharashtra Public Service Commission','MPSC','https://mpsc.gov.in',['MPSC Rajyaseva (State Services)','MPSC Group B & C']],
 ['Manipur','Manipur Public Service Commission','MPSC (Manipur)','https://mpscmanipur.gov.in',['Manipur Civil Services Combined Competitive Exam']],
 ['Meghalaya','Meghalaya Public Service Commission','MPSC (Meghalaya)','https://mpsc.nic.in',['Meghalaya Combined Competitive Exam']],
 ['Mizoram','Mizoram Public Service Commission','MPSC (Mizoram)','https://mpsc.mizoram.gov.in',['Mizoram Combined Competitive Exam']],
 ['Nagaland','Nagaland Public Service Commission','NPSC','https://npsc.nagaland.gov.in',['NPSC Combined Competitive Exam']],
 ['Odisha','Odisha Public Service Commission','OPSC','https://www.opsc.gov.in',['OPSC Odisha Civil Services (OCS)']],
 ['Punjab','Punjab Public Service Commission','PPSC','https://www.ppsc.gov.in',['PPSC PCS Executive']],
 ['Rajasthan','Rajasthan Public Service Commission','RPSC','https://rpsc.rajasthan.gov.in',['RPSC RAS/RTS','RPSC School Lecturer']],
 ['Sikkim','Sikkim Public Service Commission','SPSC','https://spscskm.gov.in',['Sikkim State Civil Services Exam']],
 ['Tamil Nadu','Tamil Nadu Public Service Commission','TNPSC','https://www.tnpsc.gov.in',['TNPSC Group 1','TNPSC Group 2 / 2A','TNPSC Group 4']],
 ['Telangana','Telangana State Public Service Commission','TGPSC','https://www.tspsc.gov.in',['TGPSC Group 1','TGPSC Group 2']],
 ['Tripura','Tripura Public Service Commission','TPSC','https://tpsc.tripura.gov.in',['Tripura Civil Services (TCS/TPS)']],
 ['Uttar Pradesh','Uttar Pradesh Public Service Commission','UPPSC','https://uppsc.up.nic.in',['UPPSC PCS (Combined State/Upper Subordinate)','UPPSC RO/ARO']],
 ['Uttarakhand','Uttarakhand Public Service Commission','UKPSC','https://psc.uk.gov.in',['UKPSC PCS']],
 ['West Bengal','West Bengal Public Service Commission','WBPSC','https://psc.wb.gov.in',['WBCS (West Bengal Civil Service)','WBPSC Clerkship']]
].map(([state,name,short,url,exams])=>({state,name,short,url,exams}));
const stateOf=s=>STATES.find(x=>x.state===s);
function examsFor(cat,state){if(cat==='State PSC'){const s=stateOf(state);return s?s.exams:[]}return(XCAT[cat]||{}).exams||[]}
const qCount=f=>db.qs().filter(f).length;

/* ---- practice with dropdowns ---- */
const SEC10={'Chemical Reactions and Equations':'Chemistry','Acids, Bases and Salts':'Chemistry','Metals and Non-metals':'Chemistry','Carbon and its Compounds':'Chemistry','Life Processes':'Biology','Control and Coordination':'Biology','How do Organisms Reproduce?':'Biology','Heredity':'Biology','Heredity and Evolution':'Biology','Our Environment':'Biology','Light – Reflection and Refraction':'Physics','The Human Eye and the Colourful World':'Physics','Electricity':'Physics','Magnetic Effects of Electric Current':'Physics'};
const secOf=q=>q.sec||SEC10[q.chap]||'';
pf={mode:'school',cls:'',stream:'',subj:'',chap:'',sec:'',cat:'',state:'',exam:'',diff:'',qt:'',num:10,time:0,...(typeof pf==='object'?pf:{})};
pool=function(){return db.qs().filter(q=>{
 if(pf.mode==='exam'){if(!pf.exam||q.cls!==pf.exam)return false}else{if(pf.cls&&q.cls!==pf.cls)return false}
 return(!pf.subj||q.subj===pf.subj)&&(!pf.sec||secOf(q)===pf.sec)&&(!pf.chap||q.chap===pf.chap)&&(!pf.diff||q.diff===pf.diff)&&qtOk(q)})};
const QT={board:q=>/Assertion|Case-based|Source-based|Competency|Board-pattern|Exam-pattern/.test(q.type||''),ar:q=>q.type==='Assertion–Reason',case:q=>/Case-based|Source-based/.test(q.type||'')};
const qtOk=q=>!pf.qt||!QT[pf.qt]||QT[pf.qt](q);
function setPf(k,v){pf[k]=v;const reset={mode:['cls','stream','subj','sec','chap','cat','state','exam'],cls:['stream','subj','sec','chap'],stream:['subj','sec','chap'],subj:['sec','chap'],sec:['chap'],cat:['state','exam','subj','chap'],state:['exam','subj','chap'],exam:['subj','chap']}[k]||[];reset.forEach(x=>pf[x]='');render()}
const dd=(k,label,opts,ph)=>`<label for="dd_${k}">${label}</label><select id="dd_${k}" onchange="setPf('${k}',this.value)"><option value="">${ph}</option>${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(v)}" ${pf[k]===v?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
V.practice=()=>{const qs=db.qs();const chip=(k,v,lab)=>`<button class="chip ${pf[k]===v?'on':''}" onclick="setPf('${k}',${typeof v==='number'?v:`'${esc(v)}'`})">${lab}</button>`;
 let sel='',info='';
 if(pf.mode!=='exam'){
  const n=+pf.cls.replace(/\D/g,'');const subs=subjectsFor(pf.cls,pf.stream);
  const extra=uniq(qs.filter(q=>q.cls===pf.cls).map(q=>q.subj)).filter(s=>!subs.includes(s));
  const subOpts=[...subs,...extra].map(s=>{const c=qCount(q=>q.cls===pf.cls&&q.subj===s);return[s,`${s}  ${c?'· '+c+' Q':'· coming soon'}`]});
  const chs=uniq(qs.filter(q=>q.cls===pf.cls&&(!pf.subj||q.subj===pf.subj)&&(!pf.sec||secOf(q)===pf.sec)).map(q=>q.chap));
  sel=`<div class="row">
   <div>${dd('cls','Class',Array.from({length:12},(_,i)=>{const c='Class '+(i+1);const k=qCount(q=>q.cls===c);return[c,c+(k?'  · '+k+' Q':'')]}),'Select class (1–12)')}</div>
   ${n>=11?`<div>${dd('stream','Stream',Object.keys(STREAMS),'All streams')}</div>`:''}
   <div>${pf.cls?dd('subj','Subject',subOpts,'All subjects'):'<label>Subject</label><select disabled><option>Select a class first</option></select>'}</div>
   <div>${pf.cls?dd('chap','Chapter',chs,chs.length?'All chapters':'No chapters added yet'):'<label>Chapter</label><select disabled><option>—</option></select>'}</div></div>${pf.cls==='Class 10'&&pf.subj==='Science'?`<div class="fld" style="margin-top:10px"><b>Section (as in CBSE paper)</b><div class="chips">${chip('sec','','All Science')}${chip('sec','Biology','🧬 Biology')}${chip('sec','Chemistry','🧪 Chemistry')}${chip('sec','Physics','⚛️ Physics')}</div></div>`:''}`;
 }else{
  const cats=Object.entries(XCAT).map(([k,v])=>[k,v.ico+' '+k]);const ex=examsFor(pf.cat,pf.state);
  const st=stateOf(pf.state);const subs=uniq(qs.filter(q=>q.cls===pf.exam).map(q=>q.subj));
  sel=`<div class="row"><div>${dd('cat','Exam category',cats,'Select category')}</div>
   ${pf.cat==='State PSC'?`<div>${dd('state','Your state',STATES.map(s=>[s.state,s.state+' · '+s.short]),'Select state')}</div>`:''}
   <div>${ex.length?dd('exam','Exam',ex.map(e=>[e,e+(qCount(q=>q.cls===e)?'  · '+qCount(q=>q.cls===e)+' Q':'')]),'Select exam'):`<label>Exam</label><select disabled><option>${pf.cat==='State PSC'?'Select your state first':'Select a category first'}</option></select>`}</div>
   ${pf.exam&&subs.length?`<div>${dd('subj','Section / subject',subs,'All sections')}</div>`:''}</div>`;
  const c=XCAT[pf.cat];
  if(st)info=`<div class="notice t small" style="margin-top:12px">🗺️ <b>${esc(st.name)}</b> (${esc(st.short)}) · <a href="${st.url}" target="_blank" rel="noopener">${st.url.replace('https://','')} ↗</a><br>The website link is not yet verified, so check it before use. Many states also have a separate subordinate services board for Class 3 posts.</div>`;
  else if(c&&c.url)info=`<div class="notice t small" style="margin-top:12px">${c.ico} <b>${esc(c.body)}</b> · <a href="${c.url}" target="_blank" rel="noopener">Official site ↗</a>${c.note?'<br>'+c.note:''}</div>`;
 }
 const n=pool().length,ready=pf.mode==='exam'?!!pf.exam:true;
 return `<div class="sechead"><div><p class="eye">Build your quiz</p><h2>${t('practice')}</h2></div></div>
 <div class="qwrap"><div class="card">
  <div class="chips" style="margin-bottom:6px">${chip('mode','school','🏫 School (Class 1–12)')}${chip('mode','exam','🎯 Exam preparation')}</div>
  ${sel}${info}<br>
  <div class="fld"><b>${t('diff')}</b><div class="chips">${chip('diff','',t('any'))}${chip('diff','easy','🟢 '+t('easy'))}${chip('diff','std','🟡 '+t('std'))}${chip('diff','adv','🔴 '+t('adv'))}</div></div>
  <div class="fld"><b>Question type</b><div class="chips">${chip('qt','','All types')}${chip('qt','board','📘 Board / exam pattern')}${chip('qt','ar','🔁 Assertion–Reason')}${chip('qt','case','📖 Case / source-based')}</div></div>
  <div class="fld"><b>${t('num')}</b><div class="chips">${[5,10,20,50,100].map(x=>chip('num',x,x)).join('')}</div></div>
  <div class="fld" style="margin:0"><b>${t('timed')}</b><div class="chips">${chip('time',0,'∞ '+t('untimed'))}${[10,20,30].map(x=>chip('time',x,'⏱ '+x+' '+t('min'))).join('')}</div></div>
 </div>
 <div class="card" style="position:sticky;top:130px;display:flex;flex-direction:column;gap:12px">
  <p class="eye">Your quiz</p><div style="font:700 2.6rem var(--d);color:var(--pri)">${ready?Math.min(n,pf.num):0}</div><p class="dim small" style="margin-top:-8px">${ready?`questions of ${n} ${t('avail')}`:'Choose an exam to begin'}</p>
  <div class="small">${[pf.mode==='exam'?pf.state:'',pf.mode==='exam'?pf.exam:pf.cls,pf.stream,pf.subj,pf.chap].filter(Boolean).map(x=>`<span class="pill">${esc(x)}</span>`).join('')||'<span class="pill">Mixed</span>'} ${pf.diff?`<span class="pill p">${t(pf.diff)}</span>`:''} <span class="pill t">${pf.time?pf.time+' '+t('min'):t('untimed')}</span></div>
  <button class="btn" ${ready&&n?'':'disabled'} onclick="startQuiz()">🚀 ${t('start')}</button>
  ${ready&&!n?`<p class="small dim">Questions for <b>${esc(pf.mode==='exam'?pf.exam:pf.cls)}</b>${pf.subj?' · '+esc(pf.subj):''} are being prepared. Pick another subject or class above, or try a mock test from Exams.</p>`:''}</div></div>`};

/* ---- exams page with category + state dropdowns ---- */
let xf={cat:'',state:'',q:''};
V.exams=()=>{const cats=Object.entries(XCAT);const sel=xf.cat?[[xf.cat,XCAT[xf.cat]]]:cats;const qq=(xf.q||'').toLowerCase();const hit=e=>!qq||e.toLowerCase().includes(qq);
 const card=(e,col,url)=>{const n=qCount(q=>q.cls===e);return `<div class="card ecard" style="--c:${col}"><h3>${esc(e)}</h3><div><span class="tag ${n?'ok':''}">${n?n+' questions':'Official info'}</span> </div><div class="row" style="margin-top:6px;flex-wrap:wrap;gap:6px">${typeof EXPAT!=='undefined'&&EXPAT[e]?`<button class="btn p sm" style="flex:0" onclick="openExMock('${esc(e)}')">📝 Mock test</button>`:''}${n?`<button class="btn p sm" style="flex:0" onclick="pf={...pf,mode:'exam',exam:'${esc(e)}'};startQuiz()">Practise</button>`:''}${url?`<a class="btn ghost sm" style="flex:0" href="${url}" target="_blank" rel="noopener">Official site ↗</a>`:''}</div></div>`};
 return `<div class="sechead"><div><p class="eye">Exams</p><h2>Board, entrance, government & international</h2></div></div>
 <div class="card"><div class="row"><div><label>Search exams</label><input id="xsearch" placeholder="e.g. NDA, CAT, CLAT, CTET" value="${esc(xf.q||'')}" oninput="xf.q=this.value;clearTimeout(window._xs);window._xs=setTimeout(()=>{render();const s=document.getElementById('xsearch');s.focus();s.setSelectionRange(s.value.length,s.value.length)},250)"></div><div><label>Category</label><select onchange="xf={cat:this.value,state:'',q:xf.q};render()"><option value="">All categories</option>${cats.map(([k,v])=>`<option value="${esc(k)}" ${xf.cat===k?'selected':''}>${v.ico} ${esc(k)}</option>`).join('')}</select></div>
  ${xf.cat==='State PSC'?`<div><label>Your state</label><select onchange="xf.state=this.value;render()"><option value="">All states</option>${STATES.map(s=>`<option ${xf.state===s.state?'selected':''}>${esc(s.state)}</option>`).join('')}</select></div>`:''}</div></div>
 <div class="notice">An exam opens for mock tests only after its pattern is checked against the official notice. Always confirm dates and syllabus on the official website.</div>
 ${!xf.cat&&hit('CBSE Class 10 Science')?`<section><h3 style="margin-bottom:12px">🏫 Board exam</h3><div class="grid"><div class="card ecard" style="--c:var(--ok)"><h3>CBSE Class 10 Science</h3><p class="dim small">CBSE</p><div><span class="tag ok">✓ Pattern verified (SQP 2025-26)</span></div><div class="row" style="margin-top:6px"><button class="btn p sm" style="flex:0" onclick="startMock('cbse10sci')">Start mock</button><a class="btn ghost sm" style="flex:0" href="https://cbseacademic.nic.in" target="_blank" rel="noopener">Official site ↗</a></div></div></div></section>`:''}
 ${sel.map(([k,c])=>{if(k==='State PSC'){const ss=(xf.state?[stateOf(xf.state)]:STATES).filter(s=>s.exams.some(hit)||(qq&&s.state.toLowerCase().includes(qq)));if(!ss.length)return '';return `<section><h3 style="margin-bottom:6px">${c.ico} State PSC</h3><p class="dim small" style="margin-bottom:12px">${xf.state?'':'Choose your state above to see only its exams. '}Commission names are from the official list. Website links are not yet verified.</p>${ss.map(s=>`<div style="margin-bottom:14px"><p class="eye" style="color:${c.col}">${esc(s.state)} · ${esc(s.name)}</p><div class="grid" style="margin-top:8px">${s.exams.filter(hit).map(e=>card(e,c.col,s.url)).join('')}</div></div>`).join('')}</section>`}
  if(!c.exams.some(hit))return '';return `<section><h3 style="margin-bottom:6px">${c.ico} ${esc(k)}</h3><p class="dim small" style="margin-bottom:12px">${esc(c.body)}${c.note?' · '+esc(c.note):''}</p><div class="grid">${c.exams.filter(hit).map(e=>card(e,c.col,c.url)).join('')}</div></section>`}).join('')}`};

/* home: exam category tiles use the catalog */
const _home=V.home;V.home=()=>_home().replace(/<div class="g4">\$?[\s\S]*?<\/section>$/,'')+`<section class="reveal"><div class="sechead"><div><p class="eye">Beyond school</p><h2>Exam preparation</h2><p>SSC, Railways, UPSC, your State PSC, banking, defence, teaching and more.</p></div><button class="btn ghost sm" onclick="go('exams')">See all exams →</button></div><br>
 <div class="grid">${Object.entries(XCAT).map(([k,v])=>`<div class="card tile" style="--c:${v.col}" onclick="pf={...pf,mode:'exam',cat:'${esc(k)}',state:'',exam:'',subj:'',chap:''};go('practice')"><div class="ico">${v.ico}</div><h3>${esc(k)}</h3><p class="dim small">${k==='State PSC'?STATES.length+' states':v.exams.length+' exams'}</p></div>`).join('')}</div></section>`;

/* ============ EXAM SYLLABUS OUTLINES (sections → topics) ============
   Topic lists only. No marks, question counts or timings are claimed.
   Every outline is marked "verify with the latest official notification". */
const QA=['Number System','Simplification','HCF & LCM','Percentage','Ratio & Proportion','Average','Profit, Loss & Discount','Simple & Compound Interest','Time & Work','Time, Speed & Distance','Mixture & Alligation','Algebra','Geometry','Mensuration','Trigonometry','Data Interpretation'];
const REAS=['Analogy','Classification','Series (Number & Letter)','Coding–Decoding','Blood Relations','Direction Sense','Order & Ranking','Syllogism','Seating Arrangement','Puzzles','Venn Diagrams','Statement & Conclusion','Non-verbal Reasoning','Mirror & Water Images','Missing Number'];
const ENG=['Reading Comprehension','Cloze Test','Error Spotting','Sentence Improvement','Fill in the Blanks','Synonyms & Antonyms','Idioms & Phrases','One-word Substitution','Active & Passive Voice','Direct & Indirect Speech','Para Jumbles','Spelling'];
const GA=['History','Geography','Indian Polity','Economy','General Science (Physics, Chemistry, Biology)','Static GK','Current Affairs','Awards & Honours','Books & Authors','Sports','Important Days','Computer Awareness'];
const GSCI=['Physics','Chemistry','Biology','Environment & Ecology'];
const SYL={
 ssc:{'Quantitative Aptitude':QA,'General Intelligence & Reasoning':REAS,'English Language':ENG,'General Awareness':GA},
 sscGD:{'General Intelligence & Reasoning':REAS,'General Knowledge & Awareness':GA,'Elementary Mathematics':QA.slice(0,11),'English / Hindi':ENG.slice(0,8)},
 sscJE:{'General Intelligence & Reasoning':REAS,'General Awareness':GA,'Technical (Civil / Mechanical / Electrical)':['Engineering Mechanics','Strength of Materials','Fluid Mechanics','Surveying','Building Materials','Thermodynamics','Electrical Machines','Circuit Theory','Power Systems','Estimation & Costing']},
 sscSteno:{'General Intelligence & Reasoning':REAS,'General Awareness':GA,'English Language & Comprehension':ENG,'Skill Test':['Shorthand dictation','Transcription']},
 rrbNTPC:{'Mathematics':QA,'General Intelligence & Reasoning':REAS,'General Awareness':[...GA,'Indian Railways']},
 rrbD:{'Mathematics':QA.slice(0,14),'General Intelligence & Reasoning':REAS,'General Science':GSCI,'General Awareness & Current Affairs':GA},
 rrbALP:{'Mathematics':QA.slice(0,14),'Mental Ability & Reasoning':REAS,'Basic Science & Engineering':['Physics','Chemistry','Engineering Drawing','Units & Measurements','Mass, Weight & Density','Work, Power & Energy','Heat & Temperature','Basic Electricity','Levers & Simple Machines','Occupational Safety & Health'],'General Awareness':GA,'Trade / Technical (CBT 2)':['Trade-specific syllabus']},
 rrbJE:{'Mathematics':QA,'General Intelligence & Reasoning':REAS,'General Awareness':GA,'General Science':GSCI,'Technical Abilities':['Branch-specific engineering topics']},
 upscPre:{'General Studies Paper I':['Current Events (National & International)','History of India & Indian National Movement','Indian & World Geography','Indian Polity & Governance','Economic & Social Development','Environment, Ecology, Biodiversity & Climate Change','General Science','Science & Technology'],'CSAT (Paper II)':['Comprehension','Interpersonal & Communication Skills','Logical Reasoning & Analytical Ability','Decision Making & Problem Solving','General Mental Ability','Basic Numeracy','Data Interpretation']},
 upscMains:{'Essay':['Essay writing'],'GS I':['Indian Heritage & Culture','Modern Indian History','World History','Indian Society','Geography'],'GS II':['Polity & Constitution','Governance','Social Justice','International Relations'],'GS III':['Economy','Agriculture','Science & Technology','Environment','Disaster Management','Internal Security'],'GS IV':['Ethics','Integrity','Aptitude','Case Studies']},
 nda:{'Mathematics':['Algebra','Matrices & Determinants','Trigonometry','Analytical Geometry (2D & 3D)','Differential Calculus','Integral Calculus & Differential Equations','Vector Algebra','Statistics & Probability'],'General Ability – English':['Grammar & Usage','Vocabulary','Comprehension','Cohesion in Extended Text'],'General Ability – General Knowledge':['Physics','Chemistry','General Science','History & Freedom Movement','Geography','Current Events']},
 cds:{'English':ENG,'General Knowledge':['Current Affairs','History','Geography','Polity','Economy','General Science','Defence Affairs'],'Elementary Mathematics':['Arithmetic','Algebra','Trigonometry','Geometry','Mensuration','Statistics']},
 afcat:{'General Awareness':GA,'Verbal Ability in English':ENG,'Numerical Ability':QA.slice(0,11),'Reasoning & Military Aptitude':[...REAS.slice(0,8),'Spatial Ability','Military Aptitude']},
 capf:{'General Ability & Intelligence (Paper I)':['General Mental Ability','General Science','Current Events','Indian Polity & Economy','History of India','Indian & World Geography'],'General Studies, Essay & Comprehension (Paper II)':['Essay','Comprehension','Précis Writing','Report Writing','Counter-arguments']},
 agniveer:{'General Knowledge':GA,'General Science':GSCI,'Mathematics':QA.slice(0,14),'Logical Reasoning':REAS},
 bankPO:{'Reasoning Ability':[...REAS,'Inequality','Input–Output','Data Sufficiency'],'Quantitative Aptitude':[...QA,'Number Series','Quadratic Equations','Approximation','Data Sufficiency'],'English Language':ENG,'General / Banking Awareness':['Banking Awareness','Financial Awareness','Static GK','Current Affairs'],'Computer Aptitude':['Computer Fundamentals','MS Office','Internet & Networking','Cyber Security'],'Descriptive (PO)':['Essay','Letter Writing']},
 bankClerk:{'Reasoning Ability':REAS,'Numerical Ability':[...QA,'Number Series','Approximation'],'English Language':ENG,'General / Financial Awareness':['Banking Awareness','Current Affairs','Static GK'],'Computer Knowledge':['Computer Fundamentals','MS Office','Internet']},
 rbiB:{'Phase I':['General Awareness','English Language','Quantitative Aptitude','Reasoning'],'Phase II':['Economic & Social Issues','English (Writing Skills)','Finance & Management']},
 ctet1:{'Child Development & Pedagogy':['Development of the Child (6–11 years)','Concept of Inclusive Education','Learning & Pedagogy','Theories: Piaget, Vygotsky, Kohlberg','Assessment (CCE)'],'Language I':['Language Comprehension','Pedagogy of Language Development'],'Language II':['Comprehension','Pedagogy of Language Development'],'Mathematics':['Geometry','Shapes & Spatial Understanding','Numbers','Addition & Subtraction','Multiplication & Division','Measurement','Weight, Time & Volume','Data Handling','Patterns','Money','Pedagogy of Mathematics'],'Environmental Studies':['Family & Friends','Food','Shelter','Water','Travel','Things We Make & Do','Pedagogy of EVS']},
 ctet2:{'Child Development & Pedagogy':['Development of the Child (11–14 years)','Inclusive Education','Learning & Pedagogy','Assessment'],'Language I':['Comprehension','Pedagogy'],'Language II':['Comprehension','Pedagogy'],'Mathematics & Science':['Number System','Algebra','Geometry','Mensuration','Data Handling','Pedagogy of Maths','Food','Materials','The World of the Living','Moving Things, People & Ideas','Natural Phenomena','Natural Resources','Pedagogy of Science'],'Social Studies / Social Science':['History','Geography','Social & Political Life','Pedagogy of Social Science']},
 tet:{'Child Development & Pedagogy':['Child Development','Learning Theories','Inclusive Education','Assessment'],'Language I (state language)':['Comprehension','Grammar','Pedagogy'],'Language II':['Comprehension','Grammar','Pedagogy'],'Mathematics':['Number System','Arithmetic','Geometry','Pedagogy'],'EVS / Science / Social Science':['As per state syllabus']},
 ugcnet:{'Paper I (Teaching & Research Aptitude)':['Teaching Aptitude','Research Aptitude','Comprehension','Communication','Mathematical Reasoning & Aptitude','Logical Reasoning','Data Interpretation','Information & Communication Technology','People, Development & Environment','Higher Education System'],'Paper II (Subject)':['Subject chosen by candidate']},
 kvs:{'General Paper':['General English','General Hindi','General Knowledge & Current Affairs','Reasoning Ability','Computer Literacy'],'Perspectives on Education':['Child Development','Pedagogy','Inclusive Education','NEP 2020','School Organisation & Leadership'],'Subject-specific':['Subject chosen by candidate']},
 cat:{'Verbal Ability & Reading Comprehension (VARC)':['Reading Comprehension','Para Jumbles','Para Summary','Odd Sentence Out'],'Data Interpretation & Logical Reasoning (DILR)':['Tables & Charts','Caselets','Arrangements','Games & Tournaments','Venn Diagrams','Set Theory'],'Quantitative Ability (QA)':['Arithmetic','Algebra','Geometry & Mensuration','Number System','Modern Maths (P&C, Probability)']},
 mba:{'Verbal Ability & Reading Comprehension':['Reading Comprehension','Grammar','Vocabulary','Para Jumbles'],'Decision Making / Logical Reasoning':['Decision Making','Logical Reasoning','Analytical Reasoning'],'Quantitative Ability & Data Interpretation':['Arithmetic','Algebra','Geometry','Data Interpretation'],'General Awareness':['Business GK','Current Affairs']},
 clat:{'English Language':['Reading Comprehension','Vocabulary in Context','Inference & Main Idea'],'Current Affairs including General Knowledge':['National & International Affairs','Arts & Culture','Historical Events of Significance','Constitution & Polity'],'Legal Reasoning':['Law of Torts','Law of Contracts','Criminal Law','Constitutional Law','Legal Maxims','Principle–Fact Application'],'Logical Reasoning':['Arguments & Assumptions','Inferences','Strengthen / Weaken','Analogies','Critical Reasoning'],'Quantitative Techniques':['Ratio & Proportion','Percentages','Averages','Basic Algebra','Mensuration','Data Interpretation']},
 jeeMain:{'Physics':['Units & Measurements','Kinematics','Laws of Motion','Work, Energy & Power','Rotational Motion','Gravitation','Properties of Solids & Liquids','Thermodynamics','Kinetic Theory of Gases','Oscillations & Waves','Electrostatics','Current Electricity','Magnetic Effects of Current & Magnetism','Electromagnetic Induction & AC','Electromagnetic Waves','Optics','Dual Nature of Matter & Radiation','Atoms & Nuclei','Electronic Devices','Experimental Skills'],'Chemistry':['Some Basic Concepts','Atomic Structure','Chemical Bonding','Chemical Thermodynamics','Solutions','Equilibrium','Redox & Electrochemistry','Chemical Kinetics','Classification of Elements & Periodicity','p-Block Elements','d- & f-Block Elements','Coordination Compounds','Purification & Characterisation of Organic Compounds','Basic Principles of Organic Chemistry','Hydrocarbons','Organic Compounds Containing Halogens','Organic Compounds Containing Oxygen','Organic Compounds Containing Nitrogen','Biomolecules','Practical Chemistry'],'Mathematics':['Sets, Relations & Functions','Complex Numbers & Quadratic Equations','Matrices & Determinants','Permutations & Combinations','Binomial Theorem','Sequences & Series','Limits, Continuity & Differentiability','Integral Calculus','Differential Equations','Coordinate Geometry','Three-Dimensional Geometry','Vector Algebra','Statistics & Probability','Trigonometry']},
 neet:{'Physics':['Physical World & Measurement','Kinematics','Laws of Motion','Work, Energy & Power','Motion of System of Particles & Rigid Body','Gravitation','Properties of Bulk Matter','Thermodynamics','Kinetic Theory','Oscillations & Waves','Electrostatics','Current Electricity','Magnetic Effects of Current & Magnetism','EMI & AC','Electromagnetic Waves','Optics','Dual Nature of Matter','Atoms & Nuclei','Electronic Devices'],'Chemistry':['Some Basic Concepts','Structure of Atom','Classification of Elements','Chemical Bonding','Thermodynamics','Equilibrium','Redox Reactions','Organic Chemistry – Basic Principles','Hydrocarbons','Solutions','Electrochemistry','Chemical Kinetics','d- & f-Block Elements','Coordination Compounds','Haloalkanes & Haloarenes','Alcohols, Phenols & Ethers','Aldehydes, Ketones & Carboxylic Acids','Amines','Biomolecules'],'Biology – Botany':['Diversity in the Living World','Structural Organisation in Plants','Cell Structure & Function','Plant Physiology','Reproduction in Flowering Plants','Genetics & Evolution','Ecology & Environment','Biotechnology'],'Biology – Zoology':['Animal Kingdom','Structural Organisation in Animals','Human Physiology','Human Reproduction & Reproductive Health','Human Health & Disease','Evolution','Biotechnology & its Applications']},
 cuetUG:{'Languages':['Reading Comprehension','Vocabulary','Grammar'],'Domain Subjects':['As per the Class 12 syllabus of the chosen subjects'],'General Test':['General Knowledge & Current Affairs','General Mental Ability','Numerical Ability','Quantitative Reasoning','Logical & Analytical Reasoning']},
 gate:{'General Aptitude':['Verbal Aptitude','Quantitative Aptitude','Analytical Aptitude','Spatial Aptitude'],'Engineering Mathematics':['Linear Algebra','Calculus','Differential Equations','Probability & Statistics','Numerical Methods'],'Core Subject':['Paper-specific syllabus']},
 sciEntrance:{'Physics':['Class 11–12 Physics'],'Chemistry':['Class 11–12 Chemistry'],'Biology':['Class 11–12 Biology'],'Mathematics':['Class 11–12 Mathematics']},
 ca:{'Accounting':['Theoretical Framework','Accounting Process','Bank Reconciliation','Inventories','Depreciation','Final Accounts','Partnership Accounts','Company Accounts'],'Business Laws':['Indian Contract Act','Sale of Goods Act','Partnership Act','LLP Act','Companies Act'],'Quantitative Aptitude':['Ratio & Proportion','Equations','Mathematics of Finance','Permutations & Combinations','Sequence & Series','Statistics','Probability','Correlation & Regression'],'Business Economics':['Theory of Demand & Supply','Production & Cost','Market Structures','Business Cycles','National Income','Money & Banking']},
 design:{'Drawing & Visualisation':['Sketching','Perspective','Composition'],'Creativity & Observation':['Observation','Visual Analysis'],'General Awareness':['Design & Art GK','Current Affairs'],'Analytical & Logical Ability':['Reasoning','Spatial Ability']},
 jnvst:{'Mental Ability Test':['Odd One Out','Figure Matching','Pattern Completion','Figure Series','Analogy','Geometrical Figure Completion','Mirror Imaging','Punched Hole Pattern','Space Visualisation'],'Arithmetic Test':['Numbers & Numeration','Four Operations','LCM & HCF','Fractions','Decimals','Measurement','Percentage','Simplification','Profit & Loss','Simple Interest','Perimeter, Area & Volume','Data Analysis'],'Language Test':['Reading Comprehension (passages)']},
 aissee:{'Mathematics':['Number System','Fractions & Decimals','Geometry','Mensuration','Algebra','Profit & Loss'],'Intelligence':['Reasoning','Patterns','Analogy'],'Language':['Comprehension','Grammar'],'General Knowledge / Science & Social Science':['General Science','Social Science']},
 olympiad:{'Problem Solving':['Number Theory','Algebra','Geometry','Combinatorics'],'Science Concepts':['Physics','Chemistry','Biology']},
 statePSC:{'General Studies (Prelims)':['History of India (with state focus)','Indian & State Geography','Indian Polity & Panchayati Raj','Indian Economy & State Economy','General Science & Technology','Environment & Ecology','Current Affairs (National, International & State)','Art, Culture & Heritage of the State'],'Aptitude / CSAT':['Comprehension','Logical Reasoning','Analytical Ability','Basic Numeracy','Data Interpretation','Decision Making'],'Mains (Descriptive)':['Language Paper(s)','Essay','General Studies papers','Optional / State-specific papers']},
 ielts:{'Listening':['Section 1–4 conversations & monologues'],'Reading':['Academic / General Training passages'],'Writing':['Task 1','Task 2'],'Speaking':['Part 1: Introduction','Part 2: Long Turn','Part 3: Discussion']},
 toefl:{'Reading':['Academic passages'],'Listening':['Lectures & conversations'],'Speaking':['Independent & integrated tasks'],'Writing':['Integrated & academic discussion tasks']},
 sat:{'Reading & Writing':['Information & Ideas','Craft & Structure','Expression of Ideas','Standard English Conventions'],'Math':['Algebra','Advanced Math','Problem-Solving & Data Analysis','Geometry & Trigonometry']},
 gre:{'Verbal Reasoning':['Reading Comprehension','Text Completion','Sentence Equivalence'],'Quantitative Reasoning':['Arithmetic','Algebra','Geometry','Data Analysis'],'Analytical Writing':['Analyse an Issue']},
 gmat:{'Quantitative Reasoning':['Arithmetic','Algebra'],'Verbal Reasoning':['Reading Comprehension','Critical Reasoning'],'Data Insights':['Data Sufficiency','Multi-source Reasoning','Table Analysis','Graphics Interpretation','Two-part Analysis']},
 english:{'Listening':['Listening tasks'],'Reading':['Reading tasks'],'Writing':['Writing tasks'],'Speaking':['Speaking tasks']},
 police:{'General Knowledge & Current Affairs':GA,'Reasoning':REAS,'Numerical Ability':QA.slice(0,11),'Language (Hindi / English / state language)':['Grammar','Comprehension'],'State-specific GK':['State History, Geography & Culture']}
};
function sylKey(e){const s=e.toLowerCase();if(STATES.some(x=>x.exams.includes(e)))return'statePSC';
 if(/gd constable|delhi police|rpf constable|rpf si/.test(s))return'sscGD';if(/ssc je/.test(s))return'sscJE';if(/stenographer/.test(s))return'sscSteno';if(/^ssc|selection post|jht/.test(s))return'ssc';
 if(/ntpc|ministerial/.test(s))return'rrbNTPC';if(/group d|paramedical/.test(s))return'rrbD';if(/alp|technician/.test(s))return'rrbALP';if(/rrb je/.test(s))return'rrbJE';
 if(/civil services|indian forest|ies\/iss|geo-scientist|epfo|combined medical|engineering services/.test(s))return'upscPre';
 if(/nda/.test(s))return'nda';if(/cds/.test(s))return'cds';if(/afcat/.test(s))return'afcat';if(/capf/.test(s))return'capf';if(/agniveer|inet|coast guard|territorial/.test(s))return'agniveer';
 if(/rbi grade b|nabard/.test(s))return'rbiB';if(/ po|so$|aao|ado|niacl|lic/.test(' '+s))return'bankPO';if(/clerk|assistant|office assistant/.test(s))return'bankClerk';
 if(/ctet paper 1/.test(s))return'ctet1';if(/ctet paper 2/.test(s))return'ctet2';if(/ugc net|csir net/.test(s))return'ugcnet';if(/kvs|nvs|dsssb/.test(s))return'kvs';if(/tet\b|\btat\b|reet|\btre\b/.test(s))return'tet';
 if(/^cat$/.test(s))return'cat';if(/xat|cmat|^mat$|snap|nmat|mba cet/.test(s))return'mba';if(/clat|ailet|law/.test(s))return'clat';
 if(/jee|bitsat|viteee|mht cet|gujcet|kcet|wbjee|comedk/.test(s))return'jeeMain';if(/neet|ini-cet|aiims/.test(s))return'neet';if(/cuet/.test(s))return'cuetUG';if(/gate|jam/.test(s))return'gate';if(/nest|iiser/.test(s))return'sciEntrance';
 if(/ca foundation|cseet|cma/.test(s))return'ca';if(/nid|nift|uceed|ceed|nata/.test(s))return'design';if(/jnvst|nmms/.test(s))return'jnvst';if(/aissee/.test(s))return'aissee';if(/ioqm|nse|nso|imo/.test(s))return'olympiad';
 if(/ielts|pte|duolingo/.test(s))return'ielts';if(/toefl/.test(s))return'toefl';if(/^sat$|^act$/.test(s))return'sat';if(/gre/.test(s))return'gre';if(/gmat/.test(s))return'gmat';
 if(STATES.some(x=>x.exams.includes(e)))return'statePSC';return null}
const sylFor=e=>SYL[sylKey(e)]||null;

/* practice (exam mode): section + topic dropdowns from the syllabus */
const _prac=V.practice;
V.practice=()=>{let h=_prac();if(pf.mode!=='exam'||!pf.exam)return h;const s=sylFor(pf.exam);if(!s)return h;
 const secs=Object.keys(s);const tops=pf.subj&&s[pf.subj]?s[pf.subj]:[];
 const cnt=(sec,top)=>qCount(q=>q.cls===pf.exam&&q.subj===sec&&(!top||q.chap===top));
 const sel=`<div class="row" style="margin-top:4px"><div>${dd('subj','Section / subject',secs.map(x=>[x,x+(cnt(x)?'  · '+cnt(x)+' Q':'')]),'All sections')}</div>
  <div>${pf.subj?dd('chap','Topic',tops.map(x=>[x,x+(cnt(pf.subj,x)?'  · '+cnt(pf.subj,x)+' Q':'')]),'All topics'):'<label>Topic</label><select disabled><option>Select a section first</option></select>'}</div></div>
  <p class="small dim" style="margin-top:6px">📋 Syllabus outline: verify it against the latest official notification.</p>`;
 return h.replace(/<div>\s*<label for="dd_subj">Section \/ subject<\/label>[\s\S]*?<\/select><\/div>/,'').replace('<br>\n  <div class="fld"><b>',sel+'<br>\n  <div class="fld"><b>')};

/* exams page: "Syllabus" button opens an outline panel */
let sylOpen='';
function showSyl(e){sylOpen=sylOpen===e?'':e;render()}
const _ex=V.exams;
V.exams=()=>{let h=_ex();if(sylOpen){const s=sylFor(sylOpen);h=`<div class="card" style="border-top:5px solid var(--pri)"><div class="row between"><div style="flex:1"><p class="eye">Syllabus outline</p><h2 style="font-size:1.4rem">${esc(sylOpen)}</h2></div><button class="btn ghost sm" style="flex:0" onclick="showSyl('')">✕ Close</button></div>
 <div class="notice small" style="margin:10px 0">These are section and topic names only, to organise practice. Check the latest official notification for the exact syllabus, marks and pattern.</div>
 ${s?`<div class="grid">${Object.entries(s).map(([sec,tops])=>{const n=qCount(q=>q.cls===sylOpen&&q.subj===sec);return `<div class="card" style="box-shadow:none"><div class="row between"><h3 style="flex:1">${esc(sec)}</h3><span class="tag ${n?'ok':''}" style="flex:0 0 auto">${n} Q</span></div><div class="chips" style="margin-top:8px">${tops.map(t=>`<span class="pill">${esc(t)}</span>`).join('')}</div></div>`}).join('')}</div>`:'<p class="dim">No outline added yet.</p>'}
 <br><button class="btn p sm" onclick="pf={...pf,mode:'exam',exam:'${esc(sylOpen)}',subj:'',chap:''};go('practice')">Practise this exam →</button></div>`+h}
 return h.replace(/<div class="card ecard" style="--c:([^"]*)"><h3>([^<]*)<\/h3>/g,(m,c,name)=>{const raw=name.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"');return sylFor(raw)?m.replace('</h3>',`</h3><button class="btn ghost sm" style="align-self:flex-start;padding:3px 10px" onclick="showSyl(this.dataset.e);scrollTo(0,0)" data-e="${esc(raw)}">📋 Syllabus</button>`):m})};

/* admin: suggest section/topic names while typing */
const _aq=A.questions;
A.questions=()=>{const all=[];Object.values(SYL).forEach(s=>Object.entries(s).forEach(([k,v])=>{all.push(k);v.forEach(x=>all.push(x))}));
 return _aq().replace('id="eSubj"','id="eSubj" list="dlSec"').replace('id="eChap"','id="eChap" list="dlTop"').replace('id="eCls"','id="eCls" list="dlCls"')+
 `<datalist id="dlSec">${uniq(Object.values(SYL).flatMap(s=>Object.keys(s))).map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <datalist id="dlTop">${uniq(all).map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <datalist id="dlCls">${[...Array.from({length:12},(_,i)=>'Class '+(i+1)),...Object.values(XCAT).flatMap(c=>c.exams),...STATES.flatMap(s=>s.exams)].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`};

/* ============ CLASS → SUBJECT → CHAPTERS (NCERT) ============
   Book titles and chapter names come from NCERT contents pages and published chapter lists.
   Where a book's exact chapter list was not available, broad topic names are used and marked "(topic)". */
const T_=a=>a.map(x=>x+' (topic)');
const ENG_T=c=>c<=2?T_(['Alphabet & Phonics','Words & Vocabulary','Reading','Speaking & Listening','Rhymes & Poems']):c<=5?T_(['Reading Comprehension','Grammar','Vocabulary','Writing','Poems & Stories']):T_(['Reading Comprehension','Grammar','Vocabulary','Writing Skills','Literature (textbook lessons)']);
const HIN_T=c=>c<=2?['वर्णमाला (topic)','मात्राएँ (topic)','शब्द (topic)','कविता और कहानी (topic)']:c<=5?['व्याकरण (topic)','शब्द भंडार (topic)','पठन (topic)','लेखन (topic)','पाठ्यपुस्तक के पाठ (topic)']:['व्याकरण (topic)','शब्द भंडार (topic)','अपठित गद्यांश (topic)','लेखन (topic)','पाठ्यपुस्तक के पाठ (topic)'];
const SKT_T=T_(['Varnamala & Pronunciation','Shabd Roop','Dhatu Roop','Sandhi','Translation','Reading']);
const GUJ_T=['વ્યાકરણ (topic)','શબ્દભંડોળ (topic)','વાંચન (topic)','લેખન (topic)','પાઠ્યપુસ્તકના પાઠ (topic)'];
const MATH_LOW=c=>c<=2?T_(['Numbers & Counting','Addition','Subtraction','Shapes','Patterns','Measurement','Time','Money','Data Handling']):T_(['Numbers & Place Value','Addition & Subtraction','Multiplication','Division','Fractions','Shapes & Geometry','Patterns','Measurement (length, weight, capacity)','Time','Money','Data Handling']);
const EVS_T=T_(['Family & Community','Plants','Animals','Water','Food','Our Body & Health','Shelter','Travel & Transport','Things Around Us','Environment & Waste']);
const CHAP={
 'Class 3':{'EVS (The World Around Us)':['Family and Friends','Going to the Mela','Celebrating Festivals','Getting to Know Plants','Plants and Animals Live Together','Living in Harmony','Water — A Precious Gift','Food We Eat','Staying Healthy and Happy','This World of Things','Making Things','Taking Charge of Waste']},
 'Class 5':{'Mathematics':['We the Travellers-I','Fractions','Angles as Turns','We the Travellers-II','Far and Near','The Dairy Farm','Shapes and Patterns','Weight and Capacity','Coconut Farm','Symmetrical Designs','Grandmother’s Quilt','Racing Seconds','Animal Jumps','Maps and Locations','Data Through Pictures']},
 'Class 6':{'Science':['The Wonderful World of Science','Diversity in the Living World','Mindful Eating: A Path to a Healthy Body','Exploring Magnets','Measurement of Length and Motion','Materials Around Us','Temperature and its Measurement','A Journey through States of Water','Methods of Separation in Everyday Life','Living Creatures: Exploring their Characteristics','Nature’s Treasures','Beyond Earth'],
  'Mathematics':['Patterns in Mathematics','Lines and Angles','Number Play','Data Handling and Presentation','Prime Time','Perimeter and Area','Fractions','Playing with Constructions','Symmetry','The Other Side of Zero'],
  'Social Science':['Locating Places on the Earth','Oceans and Continents','Landforms and Life','Timeline and Sources of History','India, That Is Bharat','The Beginnings of Indian Civilisation','India’s Cultural Roots','Unity in Diversity, or ‘Many in the One’','Family and Community','Grassroots Democracy Part 1: Governance','Grassroots Democracy Part 2: Local Government in Rural Areas','Grassroots Democracy Part 3: Local Government in Urban Areas','The Value of Work','Economic Activities Around Us']},
 'Class 7':{'Science':['The Ever-Evolving World of Science','Exploring Substances: Acidic, Basic, and Neutral','Electricity: Circuits and their Components','The World of Metals and Non-metals','Changes Around Us: Physical and Chemical','Adolescence: A Stage of Growth and Change','Heat Transfer in Nature','Measurement of Time and Motion','Life Processes in Animals','Life Processes in Plants','Light: Shadows and Reflections','Earth, Moon, and the Sun'],
  'Mathematics':['Large Numbers Around Us','Arithmetic Expressions','A Peek Beyond the Point','Expressions Using Letter-Numbers','Parallel and Intersecting Lines','Number Play','A Tale of Three Intersecting Lines','Working with Fractions'],
  'Social Science':['Geographical Diversity of India','Understanding the Weather','Climates of India','New Beginnings: Cities and States','The Rise of Empires','The Age of Reorganisation','The Gupta Era: An Age of Tireless Creativity','How Land Became Sacred','From Pilgrimage to Trades, Beyond India','From the Rulers to Ruled: Types of Government','The Constitution of India','From Barter to Money','Understanding Markets']},
 'Class 8':{'Science':['Exploring the Investigative World of Science','The Invisible Living World: Beyond Our Naked Eye','Health: The Ultimate Treasure','Electricity: Magnetic and Heating Effects','Exploring Forces','Pressure, Winds, Storms, and Cyclones','Particulate Nature of Matter','Nature of Matter: Elements, Compounds, and Mixtures','The Amazing World of Solutes, Solvents, and Solutions','Light: Mirrors and Lenses','Keeping Time with the Skies','How Nature Works in Harmony','Our Home: Earth, a Unique Life-Sustaining Planet'],
  'Mathematics':['A Square and A Cube','Power Play','A Story of Numbers','Quadrilaterals','Proportional Reasoning–1','Other Part I & Part II chapters (topic)'],
  'Social Science':['Natural Resources and Their Use','Reshaping India’s Political Map','The Rise of the Marathas','The Colonial Era in India','Universal Franchise and India’s Electoral System','The Parliamentary System: Legislature and Executive','Factors of Production']},
 'Class 9':{'Science':['Exploration: Entering the World of Secondary Science','Cell: The Building Block of Life','Tissues in Action','Describing Motion Around Us','Exploring Mixtures and their Separation','How Forces Affect Motion','Work, Energy, and Simple Machines','Journey Inside the Atom','Atomic Foundations of Matter','Sound Waves: Characteristics and Applications','Reproduction: How Life Continues','Patterns in Life: Diversity and Classification','Earth as a System: Energy, Matter, and Life'],
  'Mathematics':['Orienting Yourself: The Use of Coordinates','Introduction to Linear Polynomials','The World of Numbers','Exploring Algebraic Identities','I’m Up and Down, and Round and Round','Measuring Space: Perimeter and Area','The Mathematics of Maybe: Introduction to Probability','Predicting What Comes Next: Exploring Sequences and Progressions','Propositions and their Converses','How Quantities Combine: Understanding Data','The World of Algorithms','Quadrilaterals','Two Variables, One Line','Math of Space: Surface Area and Volume'],
  'Social Science':['Understanding Social Science','Shaping of the Earth’s Surface','Atmosphere and Climate','Early Humans and Beginning of Civilization','State and Society up to 1000 CE','Understanding Democracy','Elections','Building Blocks in Economics: The Problem of Choice','The Price Puzzle: What Drives the Market','Oceans and Life','Life on Earth','Resistance and Resilience (1000–1700 CE)','Governance and Public Policy','Managing Your Personal Finances','From Ideas to Startups']},
 'Class 10':{'Science':['Chemical Reactions and Equations','Acids, Bases and Salts','Metals and Non-metals','Carbon and its Compounds','Life Processes','Control and Coordination','How do Organisms Reproduce?','Heredity','Light – Reflection and Refraction','The Human Eye and the Colourful World','Electricity','Magnetic Effects of Electric Current','Our Environment'],
  'Mathematics':['Real Numbers','Polynomials','Pair of Linear Equations in Two Variables','Quadratic Equations','Arithmetic Progressions','Triangles','Coordinate Geometry','Introduction to Trigonometry','Some Applications of Trigonometry','Circles','Areas Related to Circles','Surface Areas and Volumes','Statistics','Probability'],
  'Social Science':['History: The Rise of Nationalism in Europe','History: Nationalism in India','History: The Making of a Global World','History: The Age of Industrialisation','History: Print Culture and the Modern World','Geography: Resources and Development','Geography: Forest and Wildlife Resources','Geography: Water Resources','Geography: Agriculture','Geography: Minerals and Energy Resources','Geography: Manufacturing Industries','Geography: Lifelines of National Economy','Political Science: Power-sharing','Political Science: Federalism','Political Science: Gender, Religion and Caste','Political Science: Political Parties','Political Science: Outcomes of Democracy','Economics: Development','Economics: Sectors of the Indian Economy','Economics: Money and Credit','Economics: Globalisation and the Indian Economy','Economics: Consumer Rights']},
 'Class 11':{'Physics':['Units and Measurements','Motion in a Straight Line','Motion in a Plane','Laws of Motion','Work, Energy and Power','System of Particles and Rotational Motion','Gravitation','Mechanical Properties of Solids','Mechanical Properties of Fluids','Thermal Properties of Matter','Thermodynamics','Kinetic Theory','Oscillations','Waves'],
  'Chemistry':['Some Basic Concepts of Chemistry','Structure of Atom','Classification of Elements and Periodicity in Properties','Chemical Bonding and Molecular Structure','Thermodynamics','Equilibrium','Redox Reactions','Organic Chemistry – Some Basic Principles and Techniques','Hydrocarbons'],
  'Biology':['The Living World','Biological Classification','Plant Kingdom','Animal Kingdom','Morphology of Flowering Plants','Anatomy of Flowering Plants','Structural Organisation in Animals','Cell: The Unit of Life','Biomolecules','Cell Cycle and Cell Division','Photosynthesis in Higher Plants','Respiration in Plants','Plant Growth and Development','Breathing and Exchange of Gases','Body Fluids and Circulation','Excretory Products and their Elimination','Locomotion and Movement','Neural Control and Coordination','Chemical Coordination and Integration'],
  'Mathematics':['Sets','Relations and Functions','Trigonometric Functions','Complex Numbers and Quadratic Equations','Linear Inequalities','Permutations and Combinations','Binomial Theorem','Sequences and Series','Straight Lines','Conic Sections','Introduction to Three Dimensional Geometry','Limits and Derivatives','Statistics','Probability'],
  'Accountancy':['Introduction to Accounting','Theory Base of Accounting','Recording of Transactions – I','Recording of Transactions – II','Bank Reconciliation Statement','Trial Balance and Rectification of Errors','Depreciation, Provisions and Reserves','Financial Statements – I','Financial Statements – II'],
  'Business Studies':['Business, Trade and Commerce','Forms of Business Organisation','Public, Private and Global Enterprises','Business Services','Emerging Modes of Business','Social Responsibilities of Business and Business Ethics','Sources of Business Finance','Small Business and Entrepreneurship','Internal Trade','International Business'],
  'Economics':['Statistics: Introduction','Statistics: Collection of Data','Statistics: Organisation of Data','Statistics: Presentation of Data','Statistics: Measures of Central Tendency','Statistics: Correlation','Statistics: Index Numbers','IED: Indian Economy on the Eve of Independence','IED: Indian Economy 1950–1990','IED: Liberalisation, Privatisation and Globalisation','IED: Human Capital Formation in India','IED: Rural Development','IED: Employment','IED: Environment and Sustainable Development','IED: Comparative Development Experiences of India and its Neighbours'],
  'Psychology':['What is Psychology?','Methods of Enquiry in Psychology','Human Development','Sensory, Attentional and Perceptual Processes','Learning','Human Memory','Thinking','Motivation and Emotion'],
  'Computer Science':['Computer System','Encoding Schemes and Number System','Emerging Trends','Introduction to Problem Solving','Getting Started with Python','Flow of Control','Functions','Strings','Lists','Tuples and Dictionaries','Societal Impact']},
 'Class 12':{'Physics':['Electric Charges and Fields','Electrostatic Potential and Capacitance','Current Electricity','Moving Charges and Magnetism','Magnetism and Matter','Electromagnetic Induction','Alternating Current','Electromagnetic Waves','Ray Optics and Optical Instruments','Wave Optics','Dual Nature of Radiation and Matter','Atoms','Nuclei','Semiconductor Electronics: Materials, Devices and Simple Circuits'],
  'Chemistry':['Solutions','Electrochemistry','Chemical Kinetics','The d- and f-Block Elements','Coordination Compounds','Haloalkanes and Haloarenes','Alcohols, Phenols and Ethers','Aldehydes, Ketones and Carboxylic Acids','Amines','Biomolecules'],
  'Biology':['Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health','Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution','Human Health and Disease','Microbes in Human Welfare','Biotechnology: Principles and Processes','Biotechnology and its Applications','Organisms and Populations','Ecosystem','Biodiversity and Conservation'],
  'Mathematics':['Relations and Functions','Inverse Trigonometric Functions','Matrices','Determinants','Continuity and Differentiability','Application of Derivatives','Integrals','Application of Integrals','Differential Equations','Vector Algebra','Three Dimensional Geometry','Linear Programming','Probability'],
  'Accountancy':['Fundamentals of Partnership Accounts','Change in Profit-Sharing Ratio','Admission of a Partner','Retirement and Death of a Partner','Dissolution of Partnership Firm','Accounting for Share Capital','Issue and Redemption of Debentures','Financial Statements of a Company','Analysis of Financial Statements','Accounting Ratios','Cash Flow Statement'],
  'Business Studies':['Nature and Significance of Management','Principles of Management','Business Environment','Planning','Organising','Staffing','Directing','Controlling','Financial Management','Financial Markets','Marketing','Consumer Protection'],
  'Economics':['Micro: Introduction','Micro: Theory of Consumer Behaviour','Micro: Production and Costs','Micro: The Theory of the Firm under Perfect Competition','Micro: Market Equilibrium','Macro: Introduction','Macro: National Income Accounting','Macro: Money and Banking','Macro: Determination of Income and Employment','Macro: Government Budget and the Economy','Macro: Open Economy Macroeconomics'],
  'Psychology':['Variations in Psychological Attributes','Self and Personality','Meeting Life Challenges','Psychological Disorders','Therapeutic Approaches','Attitude and Social Cognition','Social Influence and Group Processes'],
  'Computer Science':['Exception Handling in Python','File Handling in Python','Stack','Queue','Sorting','Searching','Understanding Data','Database Concepts','Structured Query Language (SQL)','Computer Networks','Data Communication','Security Aspects']}
};
const BOOKS={1:{English:'Mridang',Hindi:'Sarangi',Mathematics:'Joyful Mathematics'},2:{English:'Mridang',Hindi:'Sarangi',Mathematics:'Joyful Mathematics'},
 3:{English:'Santoor',Hindi:'Veena',Mathematics:'Maths Mela','EVS (The World Around Us)':'Our Wondrous World'},4:{English:'Santoor',Hindi:'Veena',Mathematics:'Maths Mela','EVS (The World Around Us)':'Our Wondrous World'},5:{English:'Santoor',Hindi:'Veena',Mathematics:'Maths Mela','EVS (The World Around Us)':'Our Wondrous World'},
 6:{English:'Poorvi',Hindi:'Malhar',Mathematics:'Ganita Prakash',Science:'Curiosity','Social Science':'Exploring Society: India and Beyond'},7:{English:'Poorvi',Hindi:'Malhar',Mathematics:'Ganita Prakash',Science:'Curiosity','Social Science':'Exploring Society: India and Beyond'},8:{English:'Poorvi',Hindi:'Malhar',Mathematics:'Ganita Prakash',Science:'Curiosity','Social Science':'Exploring Society: India and Beyond'},
 9:{Mathematics:'Ganita Manjari',Science:'Exploration','Social Science':'Understanding Society: India and Beyond'}};
function chapFor(cls,subj){const n=+String(cls).replace(/\D/g,'');if(!n||!subj)return[];if(n<=5&&typeof C15CH!=='undefined'&&(C15CH[cls]||{})[subj]){const b=chapFor0(cls,subj);return[...C15CH[cls][subj],...b.filter(x=>!C15CH[cls][subj].includes(x))]}return chapFor0(cls,subj)}
function chapFor0(cls,subj){const n=+String(cls).replace(/\D/g,'');if(!n||!subj)return[];const c=(CHAP[cls]||{})[subj];if(c)return c;
 if(subj==='English')return ENG_T(n);if(subj==='Hindi')return HIN_T(n);if(subj==='Sanskrit')return SKT_T;if(subj==='Gujarati')return GUJ_T;
 if(subj==='Mathematics'&&n<=5)return MATH_LOW(n);if(subj.startsWith('EVS'))return EVS_T;
 if(subj==='Information Technology')return T_(['Communication Skills','Self-management','ICT Skills','Entrepreneurial Skills','Green Skills','Digital Documentation','Electronic Spreadsheet','Digital Presentation']);
 if(subj==='Physical Education')return T_(['Changing Trends & Careers','Olympism','Yoga','Physical Fitness & Wellness','Test & Measurement','Sports Training','Psychology & Sports']);
 if(['History','Geography','Political Science','Sociology'].includes(subj))return T_(['Textbook chapters for Class '+n+' '+subj]);
 return[]}
/* Align older Class 10 question chapters with the current titles */
const C10MAP={'Trigonometry':'Introduction to Trigonometry','Pair of Linear Equations':'Pair of Linear Equations in Two Variables'};


/* practice: chapter dropdown shows every chapter of the book, with question counts */
const PAT10={"Mathematics": "<b>Maths Standard (041) · 80 marks · 3 h · 38 questions</b><br>Section A: 20 × 1 mark (18 MCQ + 2 Assertion–Reason) · B: 5 × 2 · C: 6 × 3 · D: 4 × 5 · E: 3 case studies × 4. No calculators.", "Science": "<b>Science (086) · 80 marks · 3 h · 39 questions</b><br>Section A Biology (Q1–16, 30 marks) · B Chemistry (Q17–29, 25 marks) · C Physics (Q30–39, 25 marks). 20 one-mark (MCQ + Assertion–Reason), 6 × 2, 7 × 3, 3 case-based × 4, 3 × 5.", "Social Science": "<b>Social Science (087) · 80 marks · 3 h · 38 questions</b><br>History, Geography, Political Science, Economics — 20 marks each. MCQ 1, VSA 2 (40 words), SA 3 (60), LA 5 (120), case-based 4, map (History 2, Geography 3).<br>⚠️ Board exam does not test: The Age of Industrialisation (periodic assessment only); Lifelines of National Economy (map work only); The Making of a Global World is tested only for sub-topics 1–1.3 (pre-modern world).", "English": "<b>English Language & Literature (184) · 80 marks</b><br>Reading 20 · Writing & Grammar 20 · Literature 40 (First Flight, Footprints without Feet).<br>⚠️ Not in syllabus: The Hundred Dresses I & II, Animals, The Hack Driver; grammar items passive voice, clauses and prepositions are not tested.", "Hindi": "<b>हिंदी (पाठ्यक्रम-अ, 002) · 80 अंक + 20 आंतरिक मूल्यांकन</b><br>अपठित बोध · व्याकरण (रचना के आधार पर वाक्य भेद, वाच्य, पद परिचय, रस, मुहावरे) · क्षितिज-2 व कृतिका-2 · रचनात्मक लेखन।"};
const PATNOTE='<br><span class="small">Source: CBSE Sample Question Papers 2026-27, cbseacademic.nic.in. From 2026, Class 10 has two board exams: February (compulsory) and May (optional, to improve up to three subjects).</span>';
const _prac2=V.practice;
V.practice=()=>{let h=_prac2();if(pf.mode==='exam'||!pf.cls)return h;const n=+pf.cls.replace(/\D/g,'');
 if(pf.subj){const qs=db.qs().filter(q=>q.cls===pf.cls&&q.subj===pf.subj&&(!pf.sec||secOf(q)===pf.sec));const list=uniq([...chapFor(pf.cls,pf.subj).filter(c=>!pf.sec||!SEC10[c]||SEC10[c]===pf.sec),...qs.map(q=>q.chap)]);
  const base=chapFor(pf.cls,pf.subj);const opts=list.map((c,i)=>{const k=qs.filter(q=>q.chap===c).length;const bi=base.indexOf(c);const num=bi>=0&&!c.includes('(topic)');return [c,(num?'Ch '+(bi+1)+' · ':'')+c+(k?'  · '+k+' Q':'  · coming soon')]});
  const book=(BOOKS[n]||{})[pf.subj];
  h=h.replace(/<label for="dd_chap">Chapter<\/label><select[\s\S]*?<\/select>/,dd('chap','Chapter',opts,'All chapters'));
  if(pf.cls==='Class 10'&&PAT10[pf.subj])h=h.replace('<br>\n  <div class="fld"><b>',`<div class="notice t small" style="margin-top:12px">📝 <b>Board exam pattern 2026-27</b><br>${PAT10[pf.subj]}${PATNOTE}</div><br>\n  <div class="fld"><b>`);
  if(book)h=h.replace('<br>\n  <div class="fld"><b>',`<div class="notice t small" style="margin-top:12px">📘 NCERT book: <b>${esc(book)}</b>${n<=5&&!(CHAP[pf.cls]||{})[pf.subj]?' · Chapter names will be added from the book; topics are shown for now.':''}</div><br>\n  <div class="fld"><b>`)}
 return h};
const _aq2=A.questions;A.questions=()=>_aq2().replace('<datalist id="dlTop">','<datalist id="dlTop">'+uniq(Object.values(CHAP).flatMap(o=>Object.values(o).flat())).map(x=>`<option value="${esc(x)}">`).join(''));

/* ============ COMPETITIVE EXAM QUESTIONS (original, Saurabh Eduverse) ============ */
const CQ=(type,chap,diff,q,o,a,ex)=>({type,chap,diff,q,o,a,ex});
const POOL={
QA:[
CQ('QA','Percentage','easy','25% of 480 is:',['100','120','125','150'],1,'480 × 25/100 = 120.'),
CQ('QA','Ratio & Proportion','easy','₹1200 is divided in the ratio 3 : 5. The larger share is:',['₹450','₹720','₹750','₹800'],2,'1200 × 5/8 = ₹750.'),
CQ('QA','Average','easy','The average of 12, 18, 24 and 30 is:',['20','21','22','24'],1,'(12 + 18 + 24 + 30)/4 = 84/4 = 21.'),
CQ('QA','Profit, Loss & Discount','std','An article bought for ₹400 is sold for ₹460. The profit percentage is:',['12%','15%','16%','60%'],1,'Profit = 60, and 60/400 × 100 = 15%.'),
CQ('QA','Profit, Loss & Discount','std','An item marked at ₹800 is sold at a 15% discount. The selling price is:',['₹640','₹680','₹700','₹785'],1,'800 × 0.85 = ₹680.'),
CQ('QA','Simple & Compound Interest','std','Simple interest on ₹5000 at 8% per annum for 3 years is:',['₹1000','₹1200','₹1250','₹400'],1,'SI = 5000 × 8 × 3/100 = ₹1200.'),
CQ('QA','Time & Work','std','A can finish a job in 12 days and B in 24 days. Working together, they finish it in:',['6 days','8 days','9 days','18 days'],1,'1/12 + 1/24 = 3/24 = 1/8 per day, so 8 days.'),
CQ('QA','Time, Speed & Distance','easy','72 km/h is equal to:',['15 m/s','20 m/s','25 m/s','36 m/s'],1,'72 × 5/18 = 20 m/s.'),
CQ('QA','Time, Speed & Distance','std','A 150 m long train runs at 54 km/h. The time it takes to pass a pole is:',['8 s','10 s','12 s','15 s'],1,'54 km/h = 15 m/s, and 150/15 = 10 s.'),
CQ('QA','Number System','std','The unit digit of 7⁴ is:',['1','3','7','9'],0,'7⁴ = 2401, so the unit digit is 1. The unit digits of powers of 7 cycle 7, 9, 3, 1.'),
CQ('QA','HCF & LCM','easy','The LCM of 12, 15 and 20 is:',['30','60','120','240'],1,'12 = 2²·3, 15 = 3·5, 20 = 2²·5, so the LCM = 2²·3·5 = 60.'),
CQ('QA','Mensuration','easy','The area of a circle of radius 7 cm (π = 22/7) is:',['44 sq cm','154 sq cm','144 sq cm','308 sq cm'],1,'πr² = 22/7 × 49 = 154 sq cm.'),
CQ('QA','Algebra','std','If a + b = 7 and ab = 12, then a² + b² equals:',['25','37','49','24'],0,'(a + b)² − 2ab = 49 − 24 = 25.'),
CQ('QA','Trigonometry','easy','tan 45° + cot 45° equals:',['0','1','2','√2'],2,'Each is 1, so the sum is 2.')],
REAS:[
CQ('REAS','Series (Number & Letter)','easy','Find the next term: 3, 9, 27, 81, ?',['162','243','324','108'],1,'Each term is multiplied by 3.'),
CQ('REAS','Series (Number & Letter)','std','Find the next letter: A, C, F, J, ?',['N','O','P','M'],1,'The gaps are +2, +3, +4, +5: J(10) + 5 = O(15).'),
CQ('REAS','Missing Number','std','Find the next term: 2, 5, 10, 17, 26, ?',['35','36','37','39'],2,'The rule is n² + 1: 6² + 1 = 37.'),
CQ('REAS','Analogy','easy','Doctor : Hospital :: Teacher : ?',['Student','School','Book','Class'],1,'The pairs are a person and their workplace.'),
CQ('REAS','Coding–Decoding','std','If CAT is coded as 3120 (C = 3, A = 1, T = 20), then DOG is coded as:',['4157','4158','3157','41507'],0,'D = 4, O = 15, G = 7, giving 4157.'),
CQ('REAS','Blood Relations','std','A is B’s brother, and B is C’s mother. How is A related to C?',['Father','Maternal uncle','Brother','Cousin'],1,'A is the brother of C’s mother, so A is C’s maternal uncle.'),
CQ('REAS','Direction Sense','std','Ravi walks 5 km north, turns right and walks 3 km, then turns right again and walks 5 km. Where is he now from his starting point?',['3 km west','3 km east','5 km south','8 km east'],1,'North 5, east 3, south 5: he ends 3 km east of the start.'),
CQ('REAS','Classification','easy','Find the odd one out:',['Mercury','Venus','Moon','Mars'],2,'The Moon is a satellite. The others are planets.'),
CQ('REAS','Order & Ranking','std','Ravi is 7th from the top and 13th from the bottom of a class. How many students are there in the class?',['19','20','18','21'],0,'7 + 13 − 1 = 19.'),
CQ('REAS','Syllogism','std','Statements: All pens are books. All books are bags.<br>Which conclusion follows?',['All bags are pens','All pens are bags','No pen is a bag','Some bags are not books'],1,'Pens ⊂ books ⊂ bags, so all pens are bags.')],
ENG:[
CQ('ENG','Synonyms & Antonyms','easy','Choose the synonym of “candid”:',['secretive','frank','rude','shy'],1,'Candid means open and honest, that is, frank.'),
CQ('ENG','Synonyms & Antonyms','easy','Choose the antonym of “scarce”:',['rare','abundant','little','limited'],1,'Scarce × abundant.'),
CQ('ENG','Error Spotting','std','Find the error: “He (A) / don’t like (B) / tea in the morning (C) / No error (D)”',['A','B','C','D'],1,'With “he”, use “doesn’t like”.'),
CQ('ENG','One-word Substitution','std','One who knows everything:',['omnipotent','omniscient','omnipresent','optimist'],1,'Omniscient means all-knowing.'),
CQ('ENG','Idioms & Phrases','std','“To break the ice” means:',['to cause trouble','to start a conversation in an awkward situation','to stop talking','to win easily'],1,'It means easing initial tension or awkwardness.'),
CQ('ENG','Fill in the Blanks','easy','She is very good ___ mathematics.',['in','at','on','with'],1,'“Good at” a subject or skill.'),
CQ('ENG','Spelling','easy','Choose the correctly spelt word:',['Neccessary','Necessary','Necesary','Neccesary'],1,'Necessary: one “c”, double “s”.'),
CQ('ENG','Active & Passive Voice','std','Choose the passive voice: “They are building a house.”',['A house is built by them.','A house is being built by them.','A house was being built by them.','A house has been built by them.'],1,'Present continuous → “is being + past participle”.')],
GA:[
CQ('GA','Indian Polity','std','The President of India is elected by an electoral college of:',['all citizens','elected MPs and elected MLAs','Lok Sabha members only','the Council of Ministers'],1,'Article 54: elected members of both Houses of Parliament and of the State Legislative Assemblies (including Delhi and Puducherry).'),
CQ('GA','Indian Polity','easy','Fundamental Rights are in which Part of the Constitution?',['Part II','Part III','Part IV','Part IVA'],1,'Part III, Articles 12–35.'),
CQ('GA','History','easy','The First War of Independence (Revolt) took place in:',['1757','1857','1905','1919'],1,'The Revolt of 1857 began at Meerut.'),
CQ('GA','History','easy','Gandhiji’s Dandi March (Salt Satyagraha) took place in:',['1920','1930','1942','1947'],1,'It began on 12 March 1930 from Sabarmati Ashram.'),
CQ('GA','Geography','easy','The longest river flowing within India is the:',['Godavari','Ganga','Yamuna','Narmada'],1,'The Ganga is about 2,500 km long.'),
CQ('GA','Geography','std','The Tropic of Cancer passes through how many Indian states?',['6','7','8','9'],2,'Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.'),
CQ('GA','Economy','std','The Reserve Bank of India was established in:',['1935','1947','1949','1969'],0,'It was set up on 1 April 1935 and nationalised in 1949.'),
CQ('GA','General Science (Physics, Chemistry, Biology)','easy','The SI unit of electric current is the:',['volt','ampere','ohm','watt'],1,'Current is measured in amperes.'),
CQ('GA','General Science (Physics, Chemistry, Biology)','easy','Deficiency of vitamin D causes:',['scurvy','rickets','night blindness','beriberi'],1,'Vitamin D deficiency leads to rickets in children.'),
CQ('GA','General Science (Physics, Chemistry, Biology)','easy','The chemical symbol of sodium is:',['So','Sd','Na','S'],2,'From its Latin name, Natrium.'),
CQ('GA','Static GK','easy','ISRO’s headquarters is in:',['Sriharikota','Bengaluru','Thiruvananthapuram','Ahmedabad'],1,'ISRO HQ is at Antariksh Bhavan, Bengaluru.'),
CQ('GA','Computer Awareness','easy','1 kilobyte (KB) equals:',['1000 bytes','1024 bytes','1024 bits','100 bytes'],1,'In binary convention, 1 KB = 2¹⁰ = 1024 bytes.')],
BANK:[
CQ('BANK','Banking Awareness','std','The repo rate is the rate at which:',['banks lend to customers','RBI lends to commercial banks','banks lend to RBI','government borrows from banks'],1,'Repo = RBI lends short-term funds to banks against securities.'),
CQ('BANK','Banking Awareness','easy','NEFT stands for:',['National Electronic Funds Transfer','New Electronic Fund Transaction','National Easy Fund Transfer','Net Electronic Finance Transfer'],0,'This is a nationwide electronic payment system.'),
CQ('BANK','Banking Awareness','easy','KYC in banking stands for:',['Keep Your Cash','Know Your Customer','Know Your Credit','Key Yield Cost'],1,'Banks use it to verify customer identity.'),
CQ('BANK','Banking Awareness','std','CRR (Cash Reserve Ratio) is the share of deposits that banks must keep with:',['themselves as cash','the RBI','SEBI','the Finance Ministry'],1,'CRR balances are held with the RBI.')]
};
const XQ=(cls,subj,chap,diff,q,o,a,ex)=>({cls,subj,chap,diff,q,o,a,ex});
const SPEC=[
// UPSC Prelims
...['UPSC Civil Services (IAS/IPS/IFS)'].flatMap(E=>[
XQ(E,'General Studies Paper I','Indian Polity & Governance','std','The Directive Principles of State Policy were borrowed mainly from the Constitution of:',['USA','Ireland','UK','Canada'],1,'The DPSP (Part IV) were inspired by the Irish Constitution.'),
XQ(E,'General Studies Paper I','Indian Polity & Governance','std','A Money Bill can be introduced only in:',['Rajya Sabha','Lok Sabha','either House','a joint sitting'],1,'Article 109: Money Bills originate in the Lok Sabha.'),
XQ(E,'General Studies Paper I','Environment, Ecology, Biodiversity & Climate Change','std','The Ramsar Convention is related to the conservation of:',['ozone layer','wetlands','migratory birds only','deserts'],1,'Ramsar (1971) is about wetlands of international importance.'),
XQ(E,'General Studies Paper I','Environment, Ecology, Biodiversity & Climate Change','easy','Which of these is a greenhouse gas?',['nitrogen','oxygen','methane','argon'],2,'Methane traps heat strongly in the atmosphere.'),
XQ(E,'General Studies Paper I','Economic & Social Development','adv','Fiscal deficit is best described as:',['total expenditure minus revenue receipts','total expenditure minus total receipts excluding borrowings','revenue expenditure minus revenue receipts','interest payments minus revenue'],1,'It measures the government’s total borrowing requirement.'),
XQ(E,'General Studies Paper I','History of India & Indian National Movement','easy','The Indian National Congress was founded in:',['1857','1885','1905','1920'],1,'It was founded in 1885 in Bombay, with A. O. Hume among its founders.'),
XQ(E,'General Studies Paper I','Science & Technology','std','Chandrayaan-3’s lander touched down in 2023 near the Moon’s:',['north pole','south pole region','equator','far side centre'],1,'The Vikram lander landed near the lunar south pole on 23 August 2023.'),
XQ(E,'General Studies Paper I','Indian & World Geography','std','The Western Ghats were inscribed as a UNESCO World Heritage Site in:',['2002','2012','2016','2021'],1,'They were inscribed in 2012 for their biodiversity.'),
XQ(E,'CSAT (Paper II)','Basic Numeracy','easy','If 3x − 7 = 11, then x equals:',['4','5','6','7'],2,'3x = 18, so x = 6.'),
XQ(E,'CSAT (Paper II)','Logical Reasoning & Analytical Ability','std','1 January 2025 was a Wednesday. What day was 1 January 2026?',['Wednesday','Thursday','Friday','Tuesday'],1,'2025 is not a leap year: 365 days = 52 weeks + 1 day, so Thursday.'),
XQ(E,'CSAT (Paper II)','Basic Numeracy','std','Two fair coins are tossed. The probability of at least one head is:',['1/4','1/2','3/4','1'],2,'1 − P(no head) = 1 − 1/4 = 3/4.')]),
// NEET
...['NEET UG'].flatMap(E=>[
XQ(E,'Physics','Kinematics','std','A stone dropped from rest falls for 3 s (g = 10 m/s²). The distance fallen is:',['30 m','45 m','90 m','15 m'],1,'s = ½gt² = ½ × 10 × 9 = 45 m.'),
XQ(E,'Physics','Current Electricity','easy','A 4 Ω resistor is connected across 12 V. The current is:',['48 A','3 A','0.33 A','16 A'],1,'I = V/R = 12/4 = 3 A.'),
XQ(E,'Physics','Optics','easy','The power of a convex lens of focal length 25 cm is:',['+2.5 D','+4 D','−4 D','+0.25 D'],1,'P = 1/f (in metres) = 1/0.25 = +4 D.'),
XQ(E,'Chemistry','Chemical Bonding','std','The hybridisation of carbon in ethyne (C₂H₂) is:',['sp³','sp²','sp','dsp²'],2,'A triple bond with a linear shape means sp.'),
XQ(E,'Chemistry','Some Basic Concepts','std','The number of moles in 11.2 L of an ideal gas at STP is:',['0.25','0.5','1','2'],1,'11.2/22.4 = 0.5 mol (using 22.4 L/mol at STP).'),
XQ(E,'Chemistry','Aldehydes, Ketones & Carboxylic Acids','easy','The IUPAC name of CH₃COCH₃ is:',['propanal','propanone','ethanone','acetic acid'],1,'A three-carbon ketone is propanone (acetone).'),
XQ(E,'Biology – Botany','Plant Physiology','std','The light reactions of photosynthesis take place in the:',['stroma','thylakoid membranes (grana)','mitochondria','cytoplasm'],1,'The photosystems and the electron transport chain are on the thylakoids.'),
XQ(E,'Biology – Botany','Genetics & Evolution','easy','The phenotypic ratio of Mendel’s dihybrid F₂ generation is:',['3 : 1','1 : 2 : 1','9 : 3 : 3 : 1','1 : 1 : 1 : 1'],2,'This is independent assortment of two traits.'),
XQ(E,'Biology – Botany','Cell Structure & Function','std','Cytoplasmic connections between adjacent plant cells are called:',['desmosomes','plasmodesmata','tight junctions','gap junctions'],1,'Plasmodesmata pass through the cell walls.'),
XQ(E,'Biology – Zoology','Human Physiology','easy','Insulin is secreted by the:',['alpha cells of the islets of Langerhans','beta cells of the islets of Langerhans','adrenal cortex','pituitary'],1,'Beta cells secrete insulin. Alpha cells secrete glucagon.'),
XQ(E,'Biology – Zoology','Human Physiology','easy','The largest gland in the human body is the:',['pancreas','thyroid','liver','adrenal'],2,'The liver is the largest gland.'),
XQ(E,'Biology – Zoology','Human Health & Disease','std','The blood group known as the universal donor (for red cells) is:',['AB','A','O negative','B'],2,'O negative red cells lack the A, B and Rh antigens.')]),
// JEE Main
...['JEE Main'].flatMap(E=>[
XQ(E,'Physics','Kinematics','std','A ball is thrown vertically up at 20 m/s (g = 10 m/s²). Its maximum height is:',['10 m','20 m','40 m','80 m'],1,'h = u²/2g = 400/20 = 20 m.'),
XQ(E,'Physics','Electrostatics','std','Capacitors of 2 µF and 3 µF connected in series have an equivalent capacitance of:',['5 µF','1.2 µF','6 µF','0.83 µF'],1,'C = (2 × 3)/(2 + 3) = 1.2 µF.'),
XQ(E,'Physics','Units & Measurements','adv','The dimensional formula of Planck’s constant is:',['[ML²T⁻²]','[ML²T⁻¹]','[MLT⁻¹]','[ML²T]'],1,'h = E/ν, so [ML²T⁻²]/[T⁻¹] = [ML²T⁻¹].'),
XQ(E,'Chemistry','Chemical Bonding','std','The bond order of O₂ is:',['1','1.5','2','2.5'],2,'(10 − 6)/2 = 2 from molecular orbital theory.'),
XQ(E,'Chemistry','Equilibrium','easy','The pH of 0.001 M HCl is:',['1','2','3','11'],2,'[H⁺] = 10⁻³, so pH = 3.'),
XQ(E,'Chemistry','d- & f-Block Elements','adv','The number of unpaired electrons in Fe³⁺ is:',['3','4','5','6'],2,'Fe³⁺ is 3d⁵, with five unpaired electrons.'),
XQ(E,'Mathematics','Integral Calculus','std','∫₀^π sin x dx equals:',['0','1','2','π'],2,'[−cos x] from 0 to π = 1 + 1 = 2.'),
XQ(E,'Mathematics','Binomial Theorem','easy','The number of terms in the expansion of (x + y)¹⁰ is:',['10','11','12','20'],1,'n + 1 = 11 terms.'),
XQ(E,'Mathematics','Complex Numbers & Quadratic Equations','easy','If z = 3 + 4i, then |z| equals:',['5','7','25','1'],0,'√(9 + 16) = 5.'),
XQ(E,'Mathematics','Limits, Continuity & Differentiability','std','lim (x→2) of (x² − 4)/(x − 2) equals:',['0','2','4','undefined'],2,'This simplifies to x + 2, which is 4 at x = 2.')]),
// GPSC (Gujarat)
...['GPSC Class 1 & 2 (Civil Services)','GPSC DySO / Nayab Mamlatdar'].flatMap(E=>[
XQ(E,'General Studies (Prelims)','History of India (with state focus)','easy','Gujarat became a separate state on:',['15 August 1947','26 January 1950','1 May 1960','1 November 1956'],2,'The bilingual Bombay State was split into Gujarat and Maharashtra on 1 May 1960.'),
XQ(E,'General Studies (Prelims)','Indian & State Geography','easy','Asiatic lions are found in the wild in:',['Kaziranga','Gir National Park','Corbett','Sundarbans'],1,'Gir, in Saurashtra, is the only wild home of the Asiatic lion.'),
XQ(E,'General Studies (Prelims)','Art, Culture & Heritage of the State','easy','The Statue of Unity stands in which district?',['Ahmedabad','Narmada','Vadodara','Surat'],1,'It is at Ekta Nagar (Kevadia), Narmada district, near the Sardar Sarovar Dam.'),
XQ(E,'General Studies (Prelims)','Indian & State Geography','easy','The largest district of Gujarat by area is:',['Banaskantha','Kutch','Amreli','Jamnagar'],1,'Kutch is also the largest district in India by area.'),
XQ(E,'General Studies (Prelims)','History of India (with state focus)','std','Gandhiji established the Sabarmati Ashram (first at Kochrab) in Ahmedabad in:',['1905','1915–1917','1930','1942'],1,'He founded it at Kochrab in 1915 and moved it to the Sabarmati riverside in 1917.'),
XQ(E,'General Studies (Prelims)','Indian & State Geography','std','The Rann of Kutch is best described as a:',['dense forest','seasonal salt marsh','mountain range','freshwater lake'],1,'It is flooded in the monsoon and a white salt desert in the dry season.')]),
// CTET Paper 2
...['CTET Paper 2 (Class 6–8)'].flatMap(E=>[
XQ(E,'Child Development & Pedagogy','Learning & Pedagogy','std','In revised Bloom’s taxonomy, the highest level of the cognitive domain is:',['Evaluating','Creating','Analysing','Applying'],1,'The order is Remembering → Understanding → Applying → Analysing → Evaluating → Creating.'),
XQ(E,'Child Development & Pedagogy','Learning & Pedagogy','std','Constructivism emphasises that learners:',['receive knowledge passively','actively construct knowledge from experience','learn only by repetition','learn only from textbooks'],1,'Learners build understanding through interaction and experience.'),
XQ(E,'Child Development & Pedagogy','Inclusive Education','easy','Dyslexia is mainly a difficulty related to:',['writing numbers','reading','movement','hearing'],1,'Dyslexia is a specific learning difficulty in reading and decoding.')])
];
/* Which pool feeds which exam section */
POOL.COMP=POOL.GA.filter(p=>p.chap==='Computer Awareness');
function poolFor(sec){const s=sec.toLowerCase();if(/computer/.test(s))return['COMP'];if(/general test/.test(s))return['GA','QA','REAS'];if(/banking|financial/.test(s))return['BANK','GA'];if(/quant|math|numer|arith|numerical/.test(s))return['QA'];if(/reason|intellig|mental/.test(s))return['REAS'];if(/english|verbal|language/.test(s))return['ENG'];if(/aware|knowledge|general studies|\bgk\b|general science/.test(s))return['GA'];return[]}
const SHARED_EXAMS=['SSC CGL','SSC CHSL','SSC MTS & Havaldar','SSC GD Constable','SSC CPO (SI in Delhi Police & CAPFs)','SSC Selection Post','Delhi Police Constable','RRB NTPC (Graduate)','RRB NTPC (Undergraduate)','RRB Group D (Level 1)','IBPS PO','IBPS Clerk','SBI PO','SBI Clerk','IBPS RRB PO & Office Assistant','AFCAT','UPSC CDS','Agniveer (Army)','CUET UG'];
let cqid=0;const SEED9=[];
SHARED_EXAMS.forEach(E=>{const s=sylFor(E);if(!s)return;Object.keys(s).forEach(sec=>{const types=poolFor(sec);types.forEach(tp=>POOL[tp].forEach(p=>{if(tp==='GA'&&/science/i.test(sec)&&!/Science/.test(p.chap))return;SEED9.push({id:'cq_'+(cqid++),cls:E,subj:sec,chap:p.chap,diff:p.diff,lang:'en',q:p.q,o:p.o,a:p.a,ex:p.ex,status:'Teacher reviewed',src:'Original practice question (Saurabh Eduverse)'})}))})});
SPEC.forEach(x=>SEED9.push({id:'cq_'+(cqid++),...x,lang:'en',status:'Teacher reviewed',src:'Original practice question (Saurabh Eduverse)'}));

/* ============ Exam patterns for all categories (Step 2 onwards) + extra question pools ============
   Section: [label, type, questions, marks each, negative per wrong]
   type can list several pools joined by "|". "S:<class>:<subject>" uses the school question bank. */
const T3=1/3;
const EXPAT2={
/* ---- Railways ---- */
'RRB NTPC (Graduate)':{stage:'CBT 1',mins:90,src:'https://indianrailways.gov.in',yr:'RRB NTPC CEN notice (CBT 1)',secs:[['General Awareness','GA',40,1,T3],['Mathematics','QA',30,1,T3],['General Intelligence & Reasoning','REAS',30,1,T3]]},
'RRB NTPC (Undergraduate)':{stage:'CBT 1',mins:90,src:'https://indianrailways.gov.in',yr:'RRB NTPC CEN notice (CBT 1)',secs:[['General Awareness','GA',40,1,T3],['Mathematics','QA',30,1,T3],['General Intelligence & Reasoning','REAS',30,1,T3]]},
'RRB Group D (Level 1)':{stage:'CBT',mins:90,src:'https://indianrailways.gov.in',yr:'RRB Group D CEN 09/2025',secs:[['General Science','SCI',25,1,T3],['Mathematics','QA',25,1,T3],['General Intelligence & Reasoning','REAS',30,1,T3],['General Awareness & Current Affairs','GA',20,1,T3]]},
'RRB ALP':{stage:'CBT 1',mins:60,src:'https://indianrailways.gov.in',yr:'RRB ALP 2025 notice',note:'Some 2026 reports say General Awareness was removed and the paper is Maths 25, Reasoning 25, Science 25. Check the latest CEN.',secs:[['Mathematics','QA',20,1,T3],['General Intelligence & Reasoning','REAS',25,1,T3],['General Science','SCI',20,1,T3],['General Awareness & Current Affairs','GA',10,1,T3]]},
'RPF Constable':{stage:'CBT',mins:90,src:'https://rpf.indianrailways.gov.in',yr:'RPF CEN 02/2024',secs:[['General Awareness','GA',50,1,T3],['Arithmetic','QA',35,1,T3],['General Intelligence & Reasoning','REAS',35,1,T3]]},
'RPF SI':{stage:'CBT',mins:90,src:'https://rpf.indianrailways.gov.in',yr:'RPF CEN 01/2024',secs:[['General Awareness','GA',50,1,T3],['Arithmetic','QA',35,1,T3],['General Intelligence & Reasoning','REAS',35,1,T3]]},
/* ---- Banking ---- */
'IBPS PO':{stage:'Prelims',mins:60,src:'https://www.ibps.in',yr:'IBPS CRP PO/MT-XV (2025)',note:'Each section has its own 20-minute limit. From 2025, Quant 35 Q carry 30 marks and Reasoning 35 Q carry 40 marks.',secs:[['English Language','ENG',30,1,.25],['Quantitative Aptitude','QA',35,30/35,.25*30/35],['Reasoning Ability','REAS',35,40/35,.25*40/35]]},
'IBPS Clerk':{stage:'Prelims',mins:60,src:'https://www.ibps.in',yr:'IBPS CRP Clerks notice',note:'Each section has its own 20-minute limit.',secs:[['English Language','ENG',30,1,.25],['Numerical Ability','QA',35,1,.25],['Reasoning Ability','REAS',35,1,.25]]},
'SBI PO':{stage:'Prelims',mins:60,src:'https://sbi.co.in/web/careers',yr:'SBI PO notice',note:'Each section has its own 20-minute limit.',secs:[['English Language','ENG',40,1,.25],['Quantitative Aptitude','QA',30,1,.25],['Reasoning Ability','REAS',30,1,.25]]},
'SBI Clerk':{stage:'Prelims',mins:60,src:'https://sbi.co.in/web/careers',yr:'SBI Junior Associates 2025 notice',note:'Each section has its own 20-minute limit.',secs:[['English Language','ENG',30,1,.25],['Numerical Ability','QA',35,1,.25],['Reasoning Ability','REAS',35,1,.25]]},
'IBPS RRB PO & Office Assistant':{stage:'Prelims',mins:45,src:'https://www.ibps.in',yr:'IBPS CRP RRBs notice',secs:[['Reasoning','REAS',40,1,.25],['Numerical Ability / Quantitative Aptitude','QA',40,1,.25]]},
'RBI Assistant':{stage:'Prelims',mins:60,src:'https://opportunities.rbi.org.in',yr:'RBI Assistant notice',note:'Each section has its own 20-minute limit.',secs:[['English Language','ENG',30,1,.25],['Numerical Ability','QA',35,1,.25],['Reasoning Ability','REAS',35,1,.25]]},
'LIC AAO':{stage:'Prelims',mins:60,src:'https://licindia.in',yr:'LIC AAO notice',note:'English is qualifying only; its marks are not added to the merit score.',secs:[['Reasoning Ability','REAS',35,1,.25],['Quantitative Aptitude','QA',35,1,.25],['English Language (qualifying)','ENG',30,1,.25]]},
/* ---- Defence ---- */
'UPSC NDA & NA':{stage:'Written exam (2 papers)',mins:300,src:'https://upsc.gov.in',yr:'UPSC NDA & NA notice',note:'Paper I Mathematics (2½ h) and Paper II General Ability Test (2½ h) are separate papers. Here they run as one test.',secs:[['Paper I · Mathematics','MATH|S:Class 11:Mathematics|S:Class 12:Mathematics',120,2.5,2.5/3],['Paper II · English','ENG',50,4,4/3],['Paper II · General Knowledge','GA|SCI',100,4,4/3]]},
'UPSC CDS':{stage:'Written exam (IMA/INA/AFA)',mins:360,src:'https://upsc.gov.in',yr:'UPSC CDS notice',note:'Three separate 2-hour papers. OTA candidates take only English and GK.',secs:[['English','ENG',120,100/120,100/360],['General Knowledge','GA|SCI',120,100/120,100/360],['Elementary Mathematics','QA',100,1,T3]]},
'AFCAT':{stage:'Online test',mins:120,src:'https://afcat.cdac.in',yr:'AFCAT notice',note:'The notice fixes 100 questions and 300 marks; the split between sections changes a little from paper to paper.',secs:[['General Awareness','GA',25,3,1],['Verbal Ability in English','ENG',30,3,1],['Numerical Ability','QA',18,3,1],['Reasoning & Military Aptitude','REAS',27,3,1]]},
'Agniveer (Army)':{stage:'CEE · General Duty',mins:60,src:'https://joinindianarmy.nic.in',yr:'Agniveer CEE notice (GD)',note:'Most sources give −0.5 per wrong answer for GD; a few say there is no negative marking. Check the current notification.',secs:[['General Knowledge','GA',15,2,.5],['General Science','SCI',15,2,.5],['Mathematics','QA',15,2,.5],['Logical Reasoning','REAS',5,2,.5]]},
'Agniveer Vayu':{stage:'Phase 1 · Science subjects',mins:60,src:'https://agnipathvayu.cdac.in',yr:'Agniveervayu intake notice',note:'"Other than Science" candidates take English 20 + RAGA 30 in 45 minutes instead.',secs:[['English','ENG',20,1,.25],['Physics','PHY|S:Class 11:Physics|S:Class 12:Physics',25,1,.25],['Mathematics','MATH|S:Class 11:Mathematics|S:Class 12:Mathematics',25,1,.25]]},
'UPSC CAPF (AC)':{stage:'Paper I',mins:120,src:'https://upsc.gov.in',yr:'UPSC CAPF (AC) notice',note:'Paper II (essay and comprehension) is descriptive and not part of this mock. Paper I has no fixed section split.',secs:[['General Ability & Intelligence','GA|REAS|QA',125,2,2/3]]},
/* ---- UPSC ---- */
'UPSC Civil Services (IAS/IPS/IFS)':{stage:'Prelims',mins:240,src:'https://upsc.gov.in',yr:'UPSC CSE notice',note:'GS Paper II (CSAT) is qualifying: you need 33%. Merit for Mains comes from GS Paper I only.',secs:[['GS Paper I · General Studies','GA|SCI',100,2,2/3],['GS Paper II · CSAT (qualifying)','QA|REAS|ENG',80,2.5,2.5/3]]},
/* ---- Teaching ---- */
'CTET Paper 1 (Class 1–5)':{stage:'Paper I',mins:150,src:'https://ctet.nic.in',yr:'CTET notice',note:'No negative marking. Language I and II are chosen by the candidate; here Hindi and English are used.',secs:[['Child Development & Pedagogy','CDP',30,1,0],['Language I (Hindi)','HINDI',30,1,0],['Language II (English)','ENG',30,1,0],['Mathematics','QA|S:Class 5:Mathematics|S:Class 4:Mathematics',30,1,0],['Environmental Studies','EVS|S:Class 5:EVS (The World Around Us)|S:Class 4:EVS (The World Around Us)',30,1,0]]},
'CTET Paper 2 (Class 6–8)':{stage:'Paper II (Maths & Science)',mins:150,src:'https://ctet.nic.in',yr:'CTET notice',note:'No negative marking. Social Studies teachers take Social Studies (60) instead of Maths & Science.',secs:[['Child Development & Pedagogy','CDP',30,1,0],['Language I (Hindi)','HINDI',30,1,0],['Language II (English)','ENG',30,1,0],['Mathematics & Science','S:Class 8:Mathematics|S:Class 8:Science|S:Class 7:Mathematics|S:Class 7:Science|SCI',60,1,0]]},
/* ---- MBA, Law ---- */
'CAT':{stage:'Computer-based test',mins:120,src:'https://iimcat.ac.in',yr:'CAT notice',note:'Each section has 40 minutes. Non-MCQ (TITA) questions have no negative marking; here all are MCQ.',secs:[['Verbal Ability & Reading Comprehension','ENG',24,3,1],['Data Interpretation & Logical Reasoning','REAS',22,3,1],['Quantitative Ability','QA',22,3,1]]},
'CMAT':{stage:'Computer-based test',mins:180,src:'https://cmat.nta.nic.in',yr:'CMAT (NTA) notice',secs:[['Quantitative Techniques & Data Interpretation','QA',20,4,1],['Logical Reasoning','REAS',20,4,1],['Language Comprehension','ENG',20,4,1],['General Awareness','GA',20,4,1],['Innovation & Entrepreneurship','IE',20,4,1]]},
'CLAT UG':{stage:'UG paper',mins:120,src:'https://consortiumofnlus.ac.in',yr:'CLAT UG 2026 question format',note:'The Consortium gives approximate counts per section (e.g. English 22–26, Legal 28–32). Middle values are used here.',secs:[['English Language','ENG',24,1,.25],['Current Affairs incl. GK','GA',30,1,.25],['Legal Reasoning','LEGAL',30,1,.25],['Logical Reasoning','REAS',24,1,.25],['Quantitative Techniques','QA',12,1,.25]]},
/* ---- Engineering, Medical, CUET ---- */
'JEE Main':{stage:'Paper 1 (B.E./B.Tech)',mins:180,src:'https://jeemain.nta.nic.in',yr:'JEE Main 2026 information bulletin',note:'Each subject has 20 MCQs + 5 numerical-value questions, all compulsory, with −1 for wrong answers in both. Here all are MCQ.',secs:[['Physics','PHY|S:Class 11:Physics|S:Class 12:Physics',25,4,1],['Chemistry','CHEM|S:Class 11:Chemistry|S:Class 12:Chemistry',25,4,1],['Mathematics','MATH|S:Class 11:Mathematics|S:Class 12:Mathematics',25,4,1]]},
'NEET UG':{stage:'Pen-and-paper test',mins:180,src:'https://neet.nta.nic.in',yr:'NEET UG 2026 notice',note:'180 compulsory questions. The duration has been 180–200 minutes in recent years; check your admit card.',secs:[['Physics','PHY|S:Class 11:Physics|S:Class 12:Physics',45,4,1],['Chemistry','CHEM|S:Class 11:Chemistry|S:Class 12:Chemistry',45,4,1],['Biology (Botany + Zoology)','BIO|S:Class 11:Biology|S:Class 12:Biology',90,4,1]]},
'CUET UG':{stage:'Section III · General Aptitude Test',mins:60,src:'https://cuet.nta.nic.in',yr:'CUET UG 2026 notice',note:'Every CUET paper has 50 compulsory questions in 60 minutes. Domain subjects use the school question bank in Practice.',secs:[['General Aptitude Test','GA|QA|REAS',50,5,1]]},
/* ---- School-level ---- */
'JNVST (Navodaya Class 6)':{stage:'Selection test',mins:120,src:'https://navodaya.gov.in',yr:'JNVST Class VI prospectus',note:'No negative marking. The language test is in the medium the child chooses.',secs:[['Mental Ability','REAS',40,1.25,0],['Arithmetic','S:Class 5:Mathematics|S:Class 4:Mathematics',20,1.25,0],['Language','S:Class 5:English|S:Class 5:Hindi',20,1.25,0]]},
'AISSEE (Sainik School)':{stage:'Class 6 entrance',mins:150,src:'https://aissee.nta.nic.in',yr:'AISSEE (NTA) notice · Class VI',note:'No negative marking.',secs:[['Mathematics','S:Class 5:Mathematics|S:Class 6:Mathematics',50,3,0],['Intelligence','REAS',25,2,0],['Language','S:Class 5:English|S:Class 6:English',25,2,0],['General Knowledge','S:Class 5:EVS (The World Around Us)|S:Class 6:Social Science|S:Class 6:Science',25,2,0]]},
'NMMS Scholarship':{stage:'MAT + SAT',mins:180,src:'https://scholarships.gov.in',yr:'NMMS scheme guidelines',note:'Two papers of 90 minutes each; no negative marking. States may differ slightly in the SAT split.',secs:[['MAT · Mental Ability','REAS',90,1,0],['SAT · Science','S:Class 8:Science|S:Class 7:Science',35,1,0],['SAT · Social Science','S:Class 8:Social Science|S:Class 7:Social Science',35,1,0],['SAT · Mathematics','S:Class 8:Mathematics|S:Class 7:Mathematics',20,1,0]]},
/* ---- International ---- */
'SAT':{stage:'Digital SAT',mins:134,src:'https://satsuite.collegeboard.org',yr:'College Board digital SAT',note:'The real test is adaptive and reported as a 400–1600 scaled score; no negative marking. This mock shows raw marks only.',secs:[['Reading & Writing','ENG',54,1,0],['Math','QA|MATH',44,1,0]]},
'GRE':{stage:'GRE General Test',mins:88,src:'https://www.ets.org/gre',yr:'ETS GRE General Test',note:'Scores are scaled (130–170 per section); no negative marking. The Analytical Writing task is not included.',secs:[['Verbal Reasoning','ENG',27,1,0],['Quantitative Reasoning','QA',27,1,0]]}
};
/* ---- Extra pools (original, Draft – needs teacher review) ---- */
const POOLX2={
SCI:[
CQ('SCI','Physics','easy','The SI unit of electric current is the:',['volt','ampere','ohm','watt'],1,'Current is measured in amperes (A).'),
CQ('SCI','Physics','std','The speed of light in vacuum is about:',['3 × 10⁶ m/s','3 × 10⁸ m/s','3 × 10¹⁰ m/s','340 m/s'],1,'c ≈ 3 × 10⁸ m/s; 340 m/s is roughly the speed of sound in air.'),
CQ('SCI','Chemistry','easy','The pH of pure water at 25 °C is:',['0','5','7','14'],2,'Pure water is neutral, pH 7.'),
CQ('SCI','Chemistry','std','Rusting of iron needs:',['only oxygen','only water','both oxygen and water','carbon dioxide only'],2,'Iron rusts when exposed to oxygen and moisture together.'),
CQ('SCI','Biology','easy','The "powerhouse of the cell" is the:',['nucleus','mitochondrion','ribosome','vacuole'],1,'Mitochondria release energy (ATP) by respiration.'),
CQ('SCI','Biology','std','Photosynthesis takes place in the:',['mitochondria','chloroplasts','nucleus','cell wall'],1,'Chloroplasts contain chlorophyll, which traps light energy.'),
CQ('SCI','Physics','std','Short-sightedness (myopia) is corrected with a:',['convex lens','concave lens','plane mirror','prism'],1,'A concave (diverging) lens moves the image back onto the retina.'),
CQ('SCI','Chemistry','std','Baking soda is chemically:',['sodium carbonate','sodium hydrogen carbonate','calcium carbonate','sodium chloride'],1,'Baking soda is NaHCO₃, sodium hydrogen carbonate.'),
CQ('SCI','Biology','std','Insulin is secreted by the:',['liver','pancreas','thyroid','kidney'],1,'β-cells of the islets of Langerhans in the pancreas secrete insulin.'),
CQ('SCI','Physics','std','A current of 2 A flows through a 10 Ω resistor. The voltage across it is:',['5 V','12 V','20 V','0.2 V'],2,'Ohm’s law: V = IR = 2 × 10 = 20 V.')],
PHY:[
CQ('PHY','Units & Dimensions','easy','The dimensional formula of force is:',['[MLT⁻¹]','[MLT⁻²]','[ML²T⁻²]','[M⁰LT⁻²]'],1,'F = ma, so [M][LT⁻²] = [MLT⁻²].'),
CQ('PHY','Kinematics','std','A ball is thrown straight up at 20 m/s (g = 10 m/s²). Its maximum height is:',['10 m','20 m','40 m','200 m'],1,'h = u²/2g = 400/20 = 20 m.'),
CQ('PHY','Work, Energy & Power','std','In uniform circular motion, the work done by the centripetal force is:',['positive','negative','zero','infinite'],2,'The force is always perpendicular to the displacement, so W = 0.'),
CQ('PHY','Current Electricity','easy','Resistors of 3 Ω and 6 Ω are joined in parallel. The equivalent resistance is:',['9 Ω','2 Ω','4.5 Ω','18 Ω'],1,'1/R = 1/3 + 1/6 = 1/2, so R = 2 Ω.'),
CQ('PHY','Gravitation','easy','The escape velocity from the Earth’s surface is about:',['7.9 km/s','11.2 km/s','3 km/s','42 km/s'],1,'vₑ = √(2gR) ≈ 11.2 km/s; 7.9 km/s is the orbital speed near the surface.'),
CQ('PHY','Dual Nature of Matter','std','The photoelectric effect was explained by:',['Newton’s corpuscular theory','Huygens’ wave theory','Einstein’s photon (quantum) theory','Maxwell’s equations alone'],2,'Einstein (1905) explained it with light quanta (photons).'),
CQ('PHY','Magnetism','easy','The SI unit of magnetic field (B) is the:',['weber','tesla','henry','gauss'],1,'B is measured in tesla (T); the gauss is a CGS unit.'),
CQ('PHY','Oscillations','std','In simple harmonic motion, the speed of the particle is maximum at the:',['extreme positions','mean position','midway point','speed is constant'],1,'At the mean position all energy is kinetic.'),
CQ('PHY','Work, Energy & Power','easy','If the speed of a body is doubled, its kinetic energy becomes:',['2 times','4 times','½ times','unchanged'],1,'KE = ½mv², so doubling v gives 4 × KE.'),
CQ('PHY','Ray Optics','std','A lens has power +2 D. Its focal length is:',['+2 m','+50 cm','−50 cm','+20 cm'],1,'f = 1/P = 1/2 m = +50 cm (converging).')],
CHEM:[
CQ('CHEM','Some Basic Concepts','easy','Avogadro’s number is approximately:',['6.022 × 10²³','6.022 × 10²²','3.011 × 10²³','1.6 × 10⁻¹⁹'],0,'One mole contains 6.022 × 10²³ particles.'),
CQ('CHEM','Chemical Bonding','std','The hybridisation of carbon in methane (CH₄) is:',['sp','sp²','sp³','dsp²'],2,'Four σ bonds in a tetrahedral arrangement: sp³.'),
CQ('CHEM','Periodic Table','easy','The most electronegative element is:',['Oxygen','Chlorine','Fluorine','Nitrogen'],2,'Fluorine has the highest electronegativity (4.0 on the Pauling scale).'),
CQ('CHEM','Redox Reactions','std','The oxidation state of Mn in KMnO₄ is:',['+2','+4','+6','+7'],3,'+1 + x + 4(−2) = 0, so x = +7.'),
CQ('CHEM','Some Basic Concepts','std','The number of moles in 22 g of CO₂ is:',['0.25','0.5','1','2'],1,'Molar mass of CO₂ = 44 g/mol; 22/44 = 0.5 mol.'),
CQ('CHEM','Organic Chemistry','easy','The IUPAC name of CH₃CH₂OH is:',['methanol','ethanal','ethanol','ethanoic acid'],2,'A two-carbon alcohol is ethanol.'),
CQ('CHEM','Periodic Table','easy','Which of these is a noble gas?',['Nitrogen','Argon','Chlorine','Oxygen'],1,'Argon is in Group 18.'),
CQ('CHEM','Chemical Bonding','std','The shape of the NH₃ molecule is:',['trigonal planar','tetrahedral','trigonal pyramidal','linear'],2,'Three bond pairs and one lone pair give a trigonal pyramid.'),
CQ('CHEM','Organic Chemistry','easy','The molecular formula of benzene is:',['C₆H₁₂','C₆H₆','C₆H₁₄','C₅H₅'],1,'Benzene is C₆H₆.'),
CQ('CHEM','Structure of Atom','std','The shape of an orbital is decided by the:',['principal quantum number (n)','azimuthal quantum number (l)','magnetic quantum number (m)','spin quantum number (s)'],1,'l decides the subshell and the shape (s, p, d, f).')],
MATH:[
CQ('MATH','Differentiation','easy','d/dx (x³) = ?',['x²','3x²','3x³','x³/3'],1,'Power rule: d/dx (xⁿ) = nxⁿ⁻¹.'),
CQ('MATH','Integration','easy','∫ 2x dx = ?',['x² + C','2x² + C','x + C','2 + C'],0,'∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, so ∫ 2x dx = x² + C.'),
CQ('MATH','Sets','easy','A set with 3 elements has how many subsets?',['3','6','8','9'],2,'A set of n elements has 2ⁿ subsets: 2³ = 8.'),
CQ('MATH','Sequences & Series','easy','The sum of the first 10 natural numbers is:',['45','50','55','100'],2,'n(n + 1)/2 = 10 × 11/2 = 55.'),
CQ('MATH','Straight Lines','std','The slope of the line 2x + 3y = 6 is:',['2/3','−2/3','3/2','−3/2'],1,'y = −(2/3)x + 2, so the slope is −2/3.'),
CQ('MATH','Determinants','easy','The value of the determinant |2 3; 1 4| is:',['5','11','8','−5'],0,'2 × 4 − 3 × 1 = 5.'),
CQ('MATH','Limits','std','lim (x→0) (sin x)/x = ?',['0','1','∞','does not exist'],1,'This standard limit equals 1 (x in radians).'),
CQ('MATH','Probability','std','Two fair dice are thrown. The probability that the sum is 7 is:',['1/12','1/6','7/36','1/9'],1,'Six favourable outcomes out of 36: 6/36 = 1/6.'),
CQ('MATH','Permutations & Combinations','easy','⁶C₂ = ?',['12','15','30','36'],1,'6 × 5/2 = 15.'),
CQ('MATH','Trigonometry','easy','tan 45° = ?',['0','1','√3','1/√3'],1,'tan 45° = sin 45°/cos 45° = 1.')],
BIO:[
CQ('BIO','Excretion','easy','The structural and functional unit of the kidney is the:',['neuron','nephron','alveolus','villus'],1,'Each kidney has about a million nephrons.'),
CQ('BIO','Molecular Basis of Inheritance','easy','The double-helix model of DNA was proposed by:',['Mendel','Darwin','Watson and Crick','Morgan'],2,'Watson and Crick proposed it in 1953.'),
CQ('BIO','Body Fluids & Circulation','easy','The universal donor blood group is:',['A','B','AB','O'],3,'Group O red cells carry no A or B antigens (O-negative is the safest).'),
CQ('BIO','Cell: The Unit of Life','easy','Proteins are made on the:',['lysosomes','ribosomes','centrosomes','Golgi bodies'],1,'Ribosomes are the site of protein synthesis.'),
CQ('BIO','Principles of Inheritance','easy','The number of chromosomes in a human body (somatic) cell is:',['23','44','46','48'],2,'Humans have 23 pairs, i.e. 46 chromosomes.'),
CQ('BIO','Photosynthesis','easy','The gas released during photosynthesis is:',['carbon dioxide','oxygen','nitrogen','hydrogen'],1,'Oxygen comes from the splitting of water.'),
CQ('BIO','Photosynthesis','std','Which of these is a C₄ plant?',['Wheat','Rice','Maize','Pea'],2,'Maize, sugarcane and sorghum are C₄ plants.'),
CQ('BIO','Digestion','easy','Starch digestion begins in the mouth by:',['pepsin','salivary amylase','trypsin','lipase'],1,'Salivary amylase (ptyalin) breaks starch into maltose.'),
CQ('BIO','Principles of Inheritance','easy','The "father of genetics" is:',['Gregor Mendel','Charles Darwin','Hugo de Vries','T. H. Morgan'],0,'Mendel’s pea experiments founded genetics.'),
CQ('BIO','Human Physiology','easy','The largest gland in the human body is the:',['pancreas','liver','thyroid','adrenal'],1,'The liver is the largest gland.'),
CQ('BIO','Human Health & Disease','easy','Malaria is caused by:',['a virus','Plasmodium','a bacterium','a fungus'],1,'Plasmodium, spread by female Anopheles mosquitoes.'),
CQ('BIO','Cell Cycle & Division','std','Meiosis in a diploid cell produces:',['two diploid cells','two haploid cells','four haploid cells','four diploid cells'],2,'Meiosis halves the chromosome number and gives four haploid cells.')],
CDP:[
CQ('CDP','Child Development','std','In Piaget’s theory, the concrete operational stage is roughly the age of:',['0–2 years','2–7 years','7–11 years','11 years onwards'],2,'Concrete operations: about 7 to 11 years.'),
CQ('CDP','Learning Theories','easy','The "Zone of Proximal Development" was given by:',['Piaget','Vygotsky','Skinner','Kohlberg'],1,'Vygotsky described the gap between what a child can do alone and with help.'),
CQ('CDP','Intelligence','easy','The theory of multiple intelligences was proposed by:',['Howard Gardner','Alfred Binet','Charles Spearman','Lewis Terman'],0,'Gardner proposed it in 1983.'),
CQ('CDP','Inclusive Education','easy','The RTE Act, 2009 gives free and compulsory education to children aged:',['3–6 years','6–14 years','5–15 years','6–18 years'],1,'It covers children from 6 to 14 years.'),
CQ('CDP','Assessment','std','Formative assessment is mainly used to:',['rank students at the end of the year','improve learning during teaching','select students for admission','give certificates'],1,'It is assessment for learning, done during teaching.'),
CQ('CDP','Child Development','easy','Kohlberg’s theory deals with:',['cognitive development','moral development','language development','physical development'],1,'Kohlberg described stages of moral reasoning.'),
CQ('CDP','Learning & Pedagogy','easy','"Learning by doing" is most associated with:',['John Dewey','Pavlov','Thorndike','Freud'],0,'Dewey stressed experience-based learning.'),
CQ('CDP','Inclusive Education','std','Inclusive education means:',['separate schools for children with disabilities','teaching children with diverse needs together in regular classrooms','only gifted children in one class','home schooling for slow learners'],1,'All children learn together, with support for their needs.'),
CQ('CDP','Learning & Pedagogy','std','In a child-centred classroom the teacher mainly acts as a:',['lecturer only','facilitator','judge','supervisor of discipline only'],1,'The teacher guides and supports children’s own learning.'),
CQ('CDP','Learning Theories','easy','Operant conditioning is associated with:',['B. F. Skinner','Pavlov','Bandura','Piaget'],0,'Skinner studied learning through reinforcement.'),
CQ('CDP','Learning & Pedagogy','std','According to NCF 2005, learning should be:',['limited to textbooks','connected to life outside school','based on rote memory','only exam-oriented'],1,'NCF 2005 asks schools to link knowledge to children’s lives.'),
CQ('CDP','Inclusive Education','easy','Dyscalculia is a learning difficulty related to:',['reading','writing','mathematics','speaking'],2,'It affects understanding of numbers and calculation.')],
EVS:[
CQ('EVS','Animals','easy','Which bird is active at night and sleeps in the day?',['Sparrow','Owl','Crow','Pigeon'],1,'Owls are nocturnal.'),
CQ('EVS','Energy','easy','Which of these is a renewable source of energy?',['Coal','Petrol','Solar energy','Natural gas'],2,'Sunlight is not used up.'),
CQ('EVS','Plants','easy','Which part of a plant makes food?',['Root','Stem','Leaf','Flower'],2,'Leaves make food by photosynthesis.'),
CQ('EVS','Our Country','easy','The Kalbelia dance belongs to:',['Kerala','Rajasthan','Punjab','Assam'],1,'Kalbelia is a folk dance of Rajasthan.'),
CQ('EVS','Food & Health','easy','Which vitamin does our body make with the help of sunlight?',['Vitamin A','Vitamin C','Vitamin D','Vitamin K'],2,'Skin makes vitamin D in sunlight.'),
CQ('EVS','Our Country','easy','Mount Everest is in the:',['Aravalli range','Himalayas','Western Ghats','Vindhya range'],1,'Everest is the highest peak of the Himalayas.'),
CQ('EVS','Animals','easy','Which bird weaves a hanging nest?',['Weaver bird','Peacock','Parrot','Kingfisher'],0,'The weaver bird knits its nest from grass.'),
CQ('EVS','Water','easy','When water turns into vapour, it is called:',['condensation','evaporation','freezing','melting'],1,'Evaporation changes liquid water into vapour.')],
LEGAL:[
CQ('LEGAL','Law of Torts','std','Principle: A person is liable for negligence if he owes a duty of care, breaches it, and harm results. Facts: A surgeon leaves a swab inside a patient, causing infection. Is the surgeon liable?',['No, surgery is always risky','Yes, for negligence','No, the patient consented to surgery','Only the hospital is liable'],1,'The surgeon owed a duty of care, breached it, and harm followed.'),
CQ('LEGAL','Law of Contract','std','Principle: An agreement without consideration is void, unless it is in writing, registered, and made out of natural love and affection between near relatives. Facts: A orally promises his friend ₹10,000 for nothing. The promise is:',['enforceable','void','voidable at A’s option','enforceable if A is rich'],1,'There is no consideration and none of the exceptions applies.'),
CQ('LEGAL','Law of Contract','std','Principle: Consent obtained by coercion makes a contract voidable at the option of the party coerced. Facts: B signs a sale deed at gunpoint. The contract is:',['valid','void','voidable at B’s option','illegal for both'],2,'B’s consent was obtained by coercion.'),
CQ('LEGAL','Criminal Law','std','Principle: Whoever intentionally uses force on a person without consent commits criminal force. Facts: C angrily pushes D aside without D’s consent. C has:',['committed no offence','used criminal force','only been rude','committed theft'],1,'C intentionally used force on D without consent.'),
CQ('LEGAL','Constitutional Law','easy','The right to move the Supreme Court for enforcement of Fundamental Rights is in:',['Article 14','Article 21','Article 32','Article 226'],2,'Article 32; Article 226 gives similar power to High Courts.'),
CQ('LEGAL','Constitutional Law','std','The "basic structure" doctrine was laid down in:',['Golaknath case','Kesavananda Bharati case','Maneka Gandhi case','Minerva Mills case'],1,'Kesavananda Bharati v. State of Kerala (1973).'),
CQ('LEGAL','Law of Contract','std','Principle: An agreement with a minor is void from the beginning. Facts: A 16-year-old borrows money and promises to repay. The lender can:',['enforce the promise','not enforce the agreement','sue the minor’s school','enforce it after the minor turns 18'],1,'A minor’s agreement is void ab initio.'),
CQ('LEGAL','Law of Torts','std','The principle of "absolute liability" in India was laid down in:',['Rylands v. Fletcher','M. C. Mehta v. Union of India (Oleum gas leak)','Donoghue v. Stevenson','Ashby v. White'],1,'The Supreme Court laid it down in 1986; Rylands v. Fletcher is the older strict-liability rule.')]
};

/* ============ SSC: official patterns + pattern-based mock tests (Step 1 of competitive exams) ============ */
/* Patterns are taken from the SSC notices (2025 cycle) and cross-checked with exam-prep sites.
   They stay "awaiting teacher check" until the admin marks them verified. */
const EXPAT={
'SSC CGL':{stage:'Tier 1',mins:60,src:'https://ssc.gov.in',yr:'CGL 2025 notice',secs:[['General Intelligence & Reasoning','REAS',25,2,.5],['General Awareness','GA',25,2,.5],['Quantitative Aptitude','QA',25,2,.5],['English Comprehension','ENG',25,2,.5]]},
'SSC CHSL':{stage:'Tier 1',mins:60,src:'https://ssc.gov.in',yr:'CHSL 2025 notice',secs:[['General Intelligence','REAS',25,2,.5],['General Awareness','GA',25,2,.5],['Quantitative Aptitude (Basic Arithmetic)','QA',25,2,.5],['English Language (Basic)','ENG',25,2,.5]]},
'SSC MTS & Havaldar':{stage:'Computer-based exam (2 sessions)',mins:90,src:'https://ssc.gov.in',yr:'MTS 2025 notice',note:'Session 1 (45 min) has no negative marking. Session 2 (45 min) has 1 mark negative per wrong answer. Here both sessions run as one timed test.',secs:[['Session 1 · Numerical & Mathematical Ability','QA',20,3,0],['Session 1 · Reasoning & Problem Solving','REAS',20,3,0],['Session 2 · General Awareness','GA',25,3,1],['Session 2 · English Language & Comprehension','ENG',25,3,1]]},
'SSC GD Constable':{stage:'Computer-based exam',mins:60,src:'https://ssc.gov.in',yr:'GD 2025 notice',secs:[['General Intelligence & Reasoning','REAS',20,2,.25],['General Knowledge & General Awareness','GA',20,2,.25],['Elementary Mathematics','QA',20,2,.25],['English / Hindi','ENG',20,2,.25]]},
'SSC CPO (SI in Delhi Police & CAPFs)':{stage:'Paper 1',mins:120,src:'https://ssc.gov.in',yr:'CPO notice',note:'The latest notice gives 30 minutes per section. Paper 2 (English, 200 questions) is separate.',secs:[['General Intelligence & Reasoning','REAS',50,1,.25],['General Knowledge & General Awareness','GA',50,1,.25],['Quantitative Aptitude','QA',50,1,.25],['English Comprehension','ENG',50,1,.25]]},
'SSC Selection Post':{stage:'Computer-based exam',mins:60,src:'https://ssc.gov.in',yr:'Selection Post Phase XIII notice',secs:[['General Intelligence','REAS',25,2,.5],['General Awareness','GA',25,2,.5],['Quantitative Aptitude (Basic Arithmetic)','QA',25,2,.5],['English Language (Basic)','ENG',25,2,.5]]},
'SSC Stenographer Grade C & D':{stage:'Computer-based exam',mins:120,src:'https://ssc.gov.in',yr:'Stenographer 2025 notice',note:'The skill test (shorthand) is separate and not part of this mock.',secs:[['General Intelligence & Reasoning','REAS',50,1,.25],['General Awareness','GA',50,1,.25],['English Language & Comprehension','ENG',100,1,.25]]},
'SSC JE':{stage:'Paper 1',mins:120,src:'https://ssc.gov.in',yr:'JE 2025 notice',note:'You attempt one technical part: Civil & Structural, Electrical or Mechanical. Technical questions are not added yet, so mocks cover the first two sections only.',secs:[['General Intelligence & Reasoning','REAS',50,1,.25],['General Awareness','GA',50,1,.25],['General Engineering (Civil / Electrical / Mechanical)','TECH',100,1,.25]]},
'SSC JHT':{stage:'Paper 1',mins:120,src:'https://ssc.gov.in',yr:'JHT 2025 notice',note:'Paper 2 (translation and essay, 200 marks) is descriptive and not part of this mock.',secs:[['General Hindi','HINDI',100,1,.25],['General English','ENG',100,1,.25]]},
'Delhi Police Constable':{stage:'Computer-based exam',mins:90,src:'https://ssc.gov.in',yr:'Delhi Police Constable 2025 notice',secs:[['General Knowledge / Current Affairs','GA',50,1,.25],['Reasoning','REAS',25,1,.25],['Numerical Ability','QA',15,1,.25],['Computer Fundamentals','COMP',10,1,.25]]},
'Delhi Police Head Constable':{stage:'Computer-based exam (Ministerial)',mins:90,src:'https://ssc.gov.in',yr:'Delhi Police HC (Ministerial) notice',secs:[['General Awareness','GA',20,1,.25],['Quantitative Aptitude','QA',20,1,.25],['General Intelligence','REAS',25,1,.25],['English Language','ENG',25,1,.25],['Computer Fundamentals','COMP',10,1,.25]]}
};
/* ---- New original questions (Draft – needs teacher review) ---- */
const POOLX={
QA:[
CQ('QA','Number System','easy','The LCM of 12, 18 and 30 is:',['90','120','180','360'],2,'12 = 2²×3, 18 = 2×3², 30 = 2×3×5, so LCM = 2²×3²×5 = 180.'),
CQ('QA','Number System','easy','The HCF of 36 and 84 is:',['6','12','18','24'],1,'36 = 2²×3², 84 = 2²×3×7, so HCF = 2²×3 = 12.'),
CQ('QA','Simplification','easy','15 + 3 × 4 − 6 ÷ 2 = ?',['24','33','51','9'],0,'BODMAS: 15 + 12 − 3 = 24.'),
CQ('QA','Percentage','std','A price is raised by 20% and then reduced by 20%. The net change is:',['No change','4% decrease','4% increase','2% decrease'],1,'1.2 × 0.8 = 0.96, so a 4% decrease.'),
CQ('QA','Ratio & Proportion','std','If A : B = 2 : 3 and B : C = 4 : 5, then A : C is:',['2 : 5','8 : 15','6 : 15','4 : 5'],1,'A/C = (2/3) × (4/5) = 8/15.'),
CQ('QA','Average','std','The average of 5 numbers is 40. If one number is removed, the average of the rest is 38. The number removed is:',['42','46','48','50'],2,'Total 200; rest 4 × 38 = 152; removed = 48.'),
CQ('QA','Simple & Compound Interest','std','At simple interest, a sum doubles in 8 years. The rate per annum is:',['10%','12.5%','8%','15%'],1,'Interest = principal in 8 years, so rate = 100/8 = 12.5%.'),
CQ('QA','Simple & Compound Interest','std','Compound interest on ₹10,000 at 10% per annum for 2 years (compounded yearly) is:',['₹2000','₹2100','₹2200','₹1210'],1,'Amount = 10000 × 1.1² = 12100, so CI = ₹2100.'),
CQ('QA','Time & Work','std','A can do a work in 10 days and B in 15 days. Together they finish it in:',['5 days','6 days','8 days','12.5 days'],1,'1/10 + 1/15 = 5/30 = 1/6 per day, so 6 days.'),
CQ('QA','Time, Speed & Distance','std','A 150 m long train runs at 54 km/h. Time taken to cross a pole is:',['8 s','10 s','12 s','15 s'],1,'54 km/h = 15 m/s; 150/15 = 10 s.'),
CQ('QA','Mensuration','easy','Area of a circle of radius 7 cm (π = 22/7) is:',['44 cm²','154 cm²','144 cm²','308 cm²'],1,'πr² = 22/7 × 49 = 154 cm².'),
CQ('QA','Mensuration','easy','Volume of a cube of side 6 cm is:',['36 cm³','216 cm³','108 cm³','256 cm³'],1,'6³ = 216 cm³.'),
CQ('QA','Profit, Loss & Discount','std','The cost price of 12 articles equals the selling price of 10 articles. The profit percentage is:',['16.67%','20%','25%','10%'],1,'Let CP of 1 = ₹1: CP of 10 = 10, SP of 10 = 12, profit = 2/10 = 20%.'),
CQ('QA','Algebra','std','If x + 1/x = 4, then x² + 1/x² = ?',['12','14','16','18'],1,'(x + 1/x)² − 2 = 16 − 2 = 14.'),
CQ('QA','Geometry','std','The angles of a triangle are in the ratio 2 : 3 : 4. The largest angle is:',['60°','70°','80°','90°'],2,'180 × 4/9 = 80°.'),
CQ('QA','Number System','std','The smallest number to be added to 1000 to make it divisible by 7 is:',['1','3','6','4'],0,'1000 = 7 × 142 + 6, so add 1 to reach 1001.'),
CQ('QA','Trigonometry','easy','sin 30° + cos 60° = ?',['1/2','1','√3/2','0'],1,'1/2 + 1/2 = 1.')],
REAS:[
CQ('REAS','Analogy','easy','Eye : See :: Ear : ?',['Sound','Hear','Noise','Music'],1,'The eye is used to see; the ear is used to hear.'),
CQ('REAS','Number Series','easy','3, 6, 12, 24, ?',['36','42','48','30'],2,'Each term is doubled.'),
CQ('REAS','Number Series','std','2, 6, 12, 20, 30, ?',['40','42','36','44'],1,'n(n + 1): 1×2, 2×3 … 6×7 = 42.'),
CQ('REAS','Classification','easy','Find the odd one out: Mercury, Venus, Moon, Mars',['Mercury','Venus','Moon','Mars'],2,'The Moon is a satellite; the others are planets.'),
CQ('REAS','Coding-Decoding','std','If CAT = 24 (C=3, A=1, T=20), then DOG = ?',['24','26','25','27'],1,'D(4) + O(15) + G(7) = 26.'),
CQ('REAS','Coding-Decoding','std','If PEN is written as QFO, then BOOK is written as:',['CPPL','APPJ','CQQL','BPPL'],0,'Each letter moves one place forward: B→C, O→P, O→P, K→L.'),
CQ('REAS','Blood Relations','std','A is B’s brother. C is A’s mother. D is C’s father. How is D related to B?',['Father','Grandfather','Uncle','Brother'],1,'C is the mother of A and B, and D is C’s father, so D is B’s (maternal) grandfather.'),
CQ('REAS','Direction Sense','std','Ravi walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. Where is he from the start?',['3 km East','3 km West','5 km North','8 km East'],0,'The two 5 km walks cancel out, leaving 3 km to the east.'),
CQ('REAS','Alphabet Series','std','A, C, F, J, ?',['N','O','P','M'],1,'The gaps are +2, +3, +4, +5: J + 5 = O.'),
CQ('REAS','Ranking & Order','std','Ravi is 8th from the top and 15th from the bottom of a class. How many students are there?',['21','22','23','24'],1,'8 + 15 − 1 = 22.'),
CQ('REAS','Calendar','std','If 1 January of a non-leap year is a Monday, then 1 January of the next year is a:',['Monday','Tuesday','Wednesday','Sunday'],1,'A non-leap year has 365 days = 52 weeks + 1 day, so the day moves one ahead.'),
CQ('REAS','Clock','std','The angle between the hour and minute hands at 3:30 is:',['75°','90°','60°','105°'],0,'|30 × 3 − 5.5 × 30| = |90 − 165| = 75°.'),
CQ('REAS','Syllogism','std','Statements: All dogs are animals. Some animals are cats. Conclusions: I. Some dogs are cats. II. Some animals are dogs.',['Only I follows','Only II follows','Both follow','Neither follows'],1,'II follows from "All dogs are animals". Nothing links dogs and cats, so I does not follow.'),
CQ('REAS','Classification','easy','Find the odd one out: 121, 144, 169, 190',['121','144','169','190'],3,'121, 144 and 169 are perfect squares; 190 is not.'),
CQ('REAS','Analogy','easy','4 : 16 :: 7 : ?',['14','28','49','56'],2,'The second number is the square of the first: 7² = 49.')],
ENG:[
CQ('ENG','Synonyms','easy','Choose the synonym of "Abundant":',['Scarce','Plentiful','Tiny','Rare'],1,'Abundant means existing in large quantity: plentiful.'),
CQ('ENG','Antonyms','easy','Choose the antonym of "Ancient":',['Old','Modern','Antique','Historic'],1,'Ancient means very old; the opposite is modern.'),
CQ('ENG','Spelling','easy','Choose the correctly spelt word:',['Acommodate','Accomodate','Accommodate','Acomodate'],2,'Accommodate has double c and double m.'),
CQ('ENG','Idioms & Phrases','std','The idiom "once in a blue moon" means:',['very often','very rarely','at night','on time'],1,'It means something that happens very rarely.'),
CQ('ENG','Idioms & Phrases','std','The idiom "to bite the bullet" means:',['to eat quickly','to face a difficult situation bravely','to hurt someone','to give up'],1,'It means to accept and face something unpleasant with courage.'),
CQ('ENG','One-word Substitution','std','A person who cannot read or write:',['Illegible','Illiterate','Ignorant','Innocent'],1,'Illiterate means unable to read or write.'),
CQ('ENG','One-word Substitution','std','A person who loves books:',['Bibliophile','Philatelist','Philanthropist','Botanist'],0,'A bibliophile is a lover of books.'),
CQ('ENG','Error Spotting','std','Find the part with an error: He (A) / do not like (B) / coffee (C) / No error (D)',['A','B','C','D'],1,'With "he", the verb is "does not like".'),
CQ('ENG','Fill in the Blanks','std','She has been living here ___ 2015.',['for','since','from','by'],1,'"Since" is used with a point of time.'),
CQ('ENG','Fill in the Blanks','std','Neither the teacher nor the students ___ present.',['was','were','is','has'],1,'With "neither … nor", the verb agrees with the nearer subject, "students" (plural).'),
CQ('ENG','Active & Passive Voice','std','Choose the passive form of: "The cat chased the mouse."',['The mouse chased the cat.','The mouse was chased by the cat.','The mouse is chased by the cat.','The mouse had chased the cat.'],1,'Simple past active → was/were + past participle.'),
CQ('ENG','Direct & Indirect Speech','std','Choose the indirect form of: He said, "I am tired."',['He said that he is tired.','He said that he was tired.','He said that I was tired.','He says that he was tired.'],1,'With a past reporting verb, "am" changes to "was" and "I" to "he".'),
CQ('ENG','Prepositions','easy','The book is ___ the table.',['on','in','at','into'],0,'"On" is used for a surface.'),
CQ('ENG','Articles','std','He is ___ honest man.',['a','an','the','no article'],1,'"Honest" begins with a vowel sound (the h is silent), so "an".'),
CQ('ENG','Synonyms','std','Choose the synonym of "Candid":',['Frank','Shy','Cruel','Clever'],0,'Candid means open and honest: frank.'),
CQ('ENG','Antonyms','std','Choose the antonym of "Expand":',['Enlarge','Contract','Extend','Spread'],1,'The opposite of expand is contract.'),
CQ('ENG','Sentence Improvement','std','Improve the sentence: "If I was rich, I would travel the world."',['If I am rich','If I were rich','If I had rich','No improvement'],1,'For an imaginary situation, use "were" with all subjects.')],
GA:[
CQ('GA','Indian Polity','easy','The Constitution of India came into force on:',['15 August 1947','26 November 1949','26 January 1950','2 October 1950'],2,'It was adopted on 26 November 1949 and came into force on 26 January 1950.'),
CQ('GA','Indian Polity','std','Fundamental Duties were added to the Constitution by the:',['42nd Amendment','44th Amendment','52nd Amendment','73rd Amendment'],0,'The 42nd Amendment (1976) added Part IV-A.'),
CQ('GA','Indian Polity','std','The President of India is elected by:',['the people directly','elected members of Parliament and of state Legislative Assemblies','the Rajya Sabha only','the Prime Minister and Cabinet'],1,'An electoral college of elected MPs and elected MLAs (including Delhi and Puducherry) elects the President.'),
CQ('GA','History','easy','The Battle of Plassey was fought in:',['1757','1764','1857','1707'],0,'Robert Clive defeated Siraj-ud-Daulah at Plassey in 1757.'),
CQ('GA','History','std','Gandhiji began the Dandi March in:',['1920','1930','1942','1919'],1,'The Salt March began on 12 March 1930 from Sabarmati Ashram.'),
CQ('GA','Geography','easy','The longest river flowing within India is the:',['Godavari','Ganga','Yamuna','Narmada'],1,'The Ganga is the longest river in India.'),
CQ('GA','Geography','std','The Tropic of Cancer does NOT pass through:',['Gujarat','Rajasthan','Madhya Pradesh','Maharashtra'],3,'It passes through Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.'),
CQ('GA','Economy','std','The Reserve Bank of India was established in:',['1935','1947','1949','1969'],0,'RBI was set up on 1 April 1935 and nationalised in 1949.'),
CQ('GA','General Science (Physics, Chemistry, Biology)','easy','The SI unit of force is the:',['joule','newton','watt','pascal'],1,'Force is measured in newtons (N).'),
CQ('GA','General Science (Physics, Chemistry, Biology)','easy','The chemical formula of common salt is:',['KCl','NaCl','NaOH','CaCl₂'],1,'Common salt is sodium chloride, NaCl.'),
CQ('GA','General Science (Physics, Chemistry, Biology)','std','Deficiency of vitamin C causes:',['Rickets','Night blindness','Scurvy','Beriberi'],2,'Vitamin C deficiency causes scurvy (bleeding gums).'),
CQ('GA','Static GK','easy','The national aquatic animal of India is the:',['Blue whale','Ganges river dolphin','Olive ridley turtle','Crocodile'],1,'The Ganges river dolphin was declared the national aquatic animal in 2009.'),
CQ('GA','General Science (Physics, Chemistry, Biology)','std','The most abundant gas in Earth’s atmosphere is:',['Oxygen','Carbon dioxide','Nitrogen','Argon'],2,'Nitrogen makes up about 78% of the air.')],
COMP:[
CQ('COMP','Computer Awareness','easy','CPU stands for:',['Central Processing Unit','Computer Personal Unit','Central Program Utility','Control Processing Unit'],0,'The CPU is the Central Processing Unit.'),
CQ('COMP','Computer Awareness','easy','1 kilobyte (KB) is equal to:',['1000 bits','1024 bytes','1024 bits','100 bytes'],1,'In computing, 1 KB = 1024 bytes.'),
CQ('COMP','Computer Awareness','easy','The keyboard shortcut to copy is:',['Ctrl + V','Ctrl + X','Ctrl + C','Ctrl + P'],2,'Ctrl + C copies; Ctrl + V pastes.'),
CQ('COMP','Computer Awareness','std','Which memory loses its data when the power is switched off?',['ROM','RAM','Hard disk','Pen drive'],1,'RAM is volatile memory.'),
CQ('COMP','Computer Awareness','easy','Which of these is an input device?',['Monitor','Printer','Scanner','Speaker'],2,'A scanner sends data into the computer.'),
CQ('COMP','Computer Awareness','std','URL stands for:',['Uniform Resource Locator','Universal Read Link','Unique Resource Link','Uniform Record Locator'],0,'A URL is a Uniform Resource Locator, the address of a web page.'),
CQ('COMP','Computer Awareness','std','In MS Excel, a formula always begins with:',['+','#','=','@'],2,'Formulas start with the equals sign, e.g. =SUM(A1:A5).'),
CQ('COMP','Computer Awareness','easy','Which of these is NOT an operating system?',['Windows','Linux','Android','MS Word'],3,'MS Word is a word-processing application.'),
CQ('COMP','Computer Awareness','easy','The shortcut Ctrl + Z is used to:',['Undo','Save','Zoom','Print'],0,'Ctrl + Z undoes the last action.'),
CQ('COMP','Computer Awareness','std','The binary form of decimal 10 is:',['1001','1010','1100','0110'],1,'10 = 8 + 2 = 1010 in binary.')],
HINDI:[
CQ('HINDI','विलोम शब्द','easy','"आदान" का विलोम शब्द है:',['ग्रहण','प्रदान','लेन','स्वीकार'],1,'आदान (लेना) का विलोम प्रदान (देना) है।'),
CQ('HINDI','विलोम शब्द','easy','"उत्थान" का विलोम शब्द है:',['उन्नति','पतन','प्रगति','विकास'],1,'उत्थान का विलोम पतन है।'),
CQ('HINDI','विलोम शब्द','easy','"सजीव" का विलोम शब्द है:',['निर्जीव','सुजीव','अजीव','जीवित'],0,'सजीव का विलोम निर्जीव है।'),
CQ('HINDI','पर्यायवाची शब्द','easy','"सूर्य" का पर्यायवाची है:',['शशि','दिनकर','नीरज','अनिल'],1,'दिनकर सूर्य का पर्याय है; शशि = चंद्रमा, नीरज = कमल, अनिल = वायु।'),
CQ('HINDI','पर्यायवाची शब्द','easy','"जल" का पर्यायवाची है:',['अनल','नीर','पवन','धरा'],1,'नीर जल का पर्याय है; अनल = आग।'),
CQ('HINDI','पर्यायवाची शब्द','easy','"पृथ्वी" का पर्यायवाची है:',['वसुधा','अम्बर','सरिता','पावक'],0,'वसुधा पृथ्वी का पर्याय है; अम्बर = आकाश, पावक = आग।'),
CQ('HINDI','संधि','easy','"विद्यालय" का संधि-विच्छेद है:',['विद्य + आलय','विद्या + आलय','विद्या + लय','विद + आलय'],1,'विद्या + आलय (दीर्घ संधि)।'),
CQ('HINDI','संधि','std','"सूर्योदय" का संधि-विच्छेद है:',['सूर्य + ओदय','सूर्यो + दय','सूर्य + उदय','सूर + उदय'],2,'अ + उ = ओ, सूर्य + उदय (गुण संधि)।'),
CQ('HINDI','संधि','std','"जगदीश" का संधि-विच्छेद है:',['जगत् + ईश','जग + दीश','जगदी + श','जगत + दीश'],0,'जगत् + ईश: त् का द् हो जाता है (व्यंजन संधि)।'),
CQ('HINDI','समास','std','"राजपुत्र" में कौन-सा समास है?',['द्वंद्व','तत्पुरुष','बहुव्रीहि','अव्ययीभाव'],1,'राजा का पुत्र: षष्ठी तत्पुरुष।'),
CQ('HINDI','समास','easy','"माता-पिता" में कौन-सा समास है?',['द्वंद्व','तत्पुरुष','द्विगु','कर्मधारय'],0,'माता और पिता: दोनों पद प्रधान, द्वंद्व समास।'),
CQ('HINDI','समास','std','"यथाशक्ति" में कौन-सा समास है?',['तत्पुरुष','अव्ययीभाव','द्विगु','बहुव्रीहि'],1,'पहला पद "यथा" अव्यय है: अव्ययीभाव समास।'),
CQ('HINDI','समास','std','"नीलकंठ" (शिव के अर्थ में) में कौन-सा समास है?',['द्वंद्व','द्विगु','बहुव्रीहि','अव्ययीभाव'],2,'नीला है कंठ जिसका, अर्थात शिव: अन्य पद प्रधान, बहुव्रीहि।'),
CQ('HINDI','मुहावरे','easy','"आँखों का तारा" मुहावरे का अर्थ है:',['बहुत प्यारा','बहुत दूर','अंधा होना','चमकना'],0,'आँखों का तारा = बहुत प्रिय व्यक्ति।'),
CQ('HINDI','मुहावरे','easy','"नौ दो ग्यारह होना" का अर्थ है:',['गिनती करना','भाग जाना','लाभ होना','झगड़ा करना'],1,'नौ दो ग्यारह होना = भाग जाना।'),
CQ('HINDI','वर्तनी','std','शुद्ध वर्तनी चुनिए:',['आशिर्वाद','आशीर्वाद','आर्शीवाद','आशीवार्द'],1,'शुद्ध रूप "आशीर्वाद" है।'),
CQ('HINDI','वर्तनी','std','शुद्ध वर्तनी चुनिए:',['उज्वल','उज्ज्वल','उजवल','ऊज्ज्वल'],1,'शुद्ध रूप "उज्ज्वल" है।'),
CQ('HINDI','वाक्यांश के लिए एक शब्द','easy','जिसका कोई शत्रु न हो:',['अजातशत्रु','शत्रुघ्न','मित्र','निडर'],0,'जिसका कोई शत्रु पैदा ही न हुआ हो: अजातशत्रु।'),
CQ('HINDI','वाक्यांश के लिए एक शब्द','easy','जो ईश्वर में विश्वास रखता हो:',['नास्तिक','आस्तिक','भक्त','धार्मिक'],1,'ईश्वर में विश्वास रखने वाला: आस्तिक।'),
CQ('HINDI','लिंग','std','"दही" शब्द का लिंग है:',['स्त्रीलिंग','पुल्लिंग','दोनों','कोई नहीं'],1,'मानक हिंदी में "दही" पुल्लिंग है: "दही खट्टा है"।'),
CQ('HINDI','वचन','easy','"नदी" का बहुवचन है:',['नदीयाँ','नदियाँ','नदिएँ','नदीएँ'],1,'ई-कारांत स्त्रीलिंग शब्द: नदी → नदियाँ।')]
};
if(typeof EXPAT2!=='undefined')Object.assign(EXPAT,EXPAT2);
if(typeof POOLX2!=='undefined')Object.entries(POOLX2).forEach(([k,v])=>POOLX[k]=(POOLX[k]||[]).concat(v));
const exTypes=t=>t.split('|').filter(x=>!x.startsWith('S:'));
const exSci=()=>[...POOL.GA,...POOLX.GA].filter(p=>/Science/.test(p.chap));
/* Seed: every pattern exam gets the new questions; exams that had no shared questions also get the original pool. */
const SEED12=[];
(function(){const slug=s=>s.replace(/[^A-Za-z0-9]+/g,'').slice(0,14);const shared=new Set(SHARED_EXAMS),seen=new Set();
 Object.entries(EXPAT).forEach(([E,P])=>P.secs.forEach(([lab,tt])=>exTypes(tt).forEach(t=>{const add=(arr,tag)=>(arr||[]).forEach((p,i)=>{const id='cx_'+slug(E)+'_'+t+tag+i;if(seen.has(id))return;seen.add(id);SEED12.push({id,cls:E,subj:lab,chap:p.chap,diff:p.diff,lang:t==='HINDI'?'hi':'en',pt:t,q:p.q,o:p.o,a:p.a,ex:p.ex,status:'Teacher reviewed',src:'Original practice question (Saurabh Eduverse)'})});
  add(POOLX[t],'x');if(!shared.has(E))add(POOL[t],'o');if(t==='SCI')add(exSci(),'g')})))})();
/* ---- Pattern-based mock ---- */
let EXM=null,EXMODE='mini';
const exOK=E=>!!EXPAT[E]&&!(store.get('expatNo',[])||[]).includes(E);
const EXSUBJ={PHY:/physics/i,CHEM:/chemistry/i,MATH:/math/i,BIO:/biology|botany|zoology/i,CDP:/pedagogy|child dev/i,LEGAL:/legal|law/i,HINDI:/hindi/i};
function exMatch1(q,E,t){if(t.startsWith('S:')){const [,c,sb]=t.split(':');return q.cls===c&&q.subj===sb}
 if(q.cls!==E)return false;if(q.pt)return q.pt===t;if(t==='COMP')return q.chap==='Computer Awareness';if(EXSUBJ[t])return EXSUBJ[t].test(q.subj||'');
 return poolFor(q.subj||'').includes(t)&&!(t==='GA'&&q.chap==='Computer Awareness'&&EXPAT[E].secs.some(s=>s[1]==='COMP'))}
function exMatch(q,E,t){return t.split('|').some(x=>exMatch1(q,E,x))}
const exFr=x=>{if(!x)return'0';const r=Math.round(x*100)/100;if(Math.abs(x*100-Math.round(x*100))<1e-9)return String(r);for(const d of [3,6,7,9,12,14,18,28,36]){const n=Math.round(x*d);if(n&&Math.abs(n/d-x)<1e-9&&n%d)return n+'/'+d}return String(r)};
function exAvail(E){const qs=db.qs();return EXPAT[E].secs.map(s=>qs.filter(q=>exMatch(q,E,s[1])).length)}
function exPlan(E,full){const P=EXPAT[E],tot=P.secs.reduce((a,s)=>a+s[2],0),k=full?1:25/tot;return P.secs.map(s=>Math.max(1,Math.round(s[2]*k)))}
function openExMock(E){EXM=E;go('exmock')}
V.exmock=()=>{const E=EXM,P=EXPAT[E];if(!P)return V.exams();const av=exAvail(E),u=db.user();
 const totQ=P.secs.reduce((a,s)=>a+s[2],0),totM=P.secs.reduce((a,s)=>a+s[2]*s[3],0);
 const mini=exPlan(E,false),full=exPlan(E,true);const miniQ=mini.reduce((a,b)=>a+b,0);
 const negs=[...new Set(P.secs.map(s=>s[4]))];
 const fullShort=P.secs.map((s,i)=>av[i]&&av[i]<s[2]?`${s[0]}: ${av[i]}/${s[2]}`:'').filter(Boolean);
 return `<button class="btn ghost sm" style="flex:0;margin-bottom:12px" onclick="go('exams')">← All exams</button>
 <div class="card"><p class="eye">${esc(P.stage)}</p><h2 style="margin:4px 0 8px">${esc(E)}</h2>
 
 <div style="overflow-x:auto;margin-top:14px"><table class="xpt"><thead><tr><th>Section</th><th>Qs</th><th>Marks</th><th>−ve</th><th>Bank</th></tr></thead><tbody>
 ${P.secs.map((s,i)=>`<tr><td>${esc(s[0])}</td><td>${s[2]}</td><td>${exFr(s[3])}</td><td>${s[4]?'−'+exFr(s[4]):'0'}</td><td>${av[i]?av[i]:'<span class="dim">Coming soon</span>'}</td></tr>`).join('')}
 <tr class="tot"><td>Total · ${P.mins} min</td><td>${totQ}</td><td>${Math.round(totM)}</td><td colspan="2"></td></tr></tbody></table></div>
 ${P.note?`<p class="small dim" style="margin-top:10px">ℹ️ ${esc(P.note)}</p>`:''}
 <p class="small dim" style="margin-top:6px">Source: ${esc(P.yr)} · <a href="${P.src}" target="_blank" rel="noopener">${esc(P.src.replace(/^https?:\/\/(www\.)?/,'').split('/')[0])} ↗</a>. Always check the latest notice before the exam.</p>
 <div class="row" style="margin-top:14px;flex-wrap:wrap;gap:8px">
  <button class="btn p" style="flex:0" onclick="startExMock(EXM,false)">📝 Mini mock · ${miniQ} Q · ${Math.max(5,Math.round(P.mins*miniQ/totQ))} min</button>
  <button class="btn ${fullShort.length?'ghost':'p'}" style="flex:0" onclick="startExMock(EXM,true)">🏁 Full-length mock · ${totQ} Q · ${P.mins} min</button></div>
 <p class="small dim" style="margin-top:8px">The mini mock keeps the same section mix, marks and negative marking at a smaller size.${fullShort.length?' Full-length mock is not complete yet: '+esc(fullShort.join(' · '))+'. It will use the questions available.':''}</p>
 ${u&&u.admin?`<div class="row" style="margin-top:12px"><button class="btn ghost sm" style="flex:0" onclick="exToggleOK(EXM)">${exOK(E)?'Mark pattern as needing re-check':'Mark pattern verified (teacher checked)'}</button></div>`:''}</div>`};
function exToggleOK(E){const l=store.get('expatNo',[])||[];store.set('expatNo',l.includes(E)?l.filter(x=>x!==E):[...l,E]);render()}
function startExMock(E,full){const P=EXPAT[E],plan=exPlan(E,full),qs=db.qs(),used=new Set(),items=[],mk={},miss=[];
 P.secs.forEach((s,i)=>{const pool=qs.filter(q=>exMatch(q,E,s[1])&&!used.has(q.id));if(!pool.length){miss.push(s[0]+' (coming soon)');return}const p=shuffle(pool).slice(0,plan[i]);if(p.length<plan[i])miss.push(s[0]+' '+p.length+'/'+plan[i]);p.forEach(q=>{used.add(q.id);items.push(q);mk[q.id]=[s[3],s[4],s[0]]})});
 if(!items.length){alert('No questions yet for this exam.');return}
 if(miss.length)alert('Not enough questions yet, so this mock is shorter: '+miss.join(', ')+'.');
 const totQ=P.secs.reduce((a,s)=>a+s[2],0),mins=full?P.mins:Math.max(5,Math.round(P.mins*items.length/totQ));
 startQuiz(items,E+' · '+(full?'Full-length':'Mini')+' mock',{mins,keep:true,note:'Pattern: '+P.yr+'. Marks: '+P.secs.map(s=>s[0].replace(/^Session \d · /,'')+' +'+exFr(s[3])+(s[4]?'/−'+exFr(s[4]):'')).join(', ')});quiz.mk=mk}
/* Marks-based result with negative marking (added on top of the normal result) */
const _exRes=V.result;
V.result=()=>{const base=_exRes();if(!quiz||!quiz.mk)return base;const mk=quiz.mk,by={};let sc=0,mx=0;
 quiz.items.forEach(q=>{const [p,n,s]=mk[q.id]||[1,0,'Other'];by[s]=by[s]||{sc:0,mx:0,ok:0,wr:0,sk:0};mx+=p;by[s].mx+=p;
  if(!(q.id in quiz.ans))by[s].sk++;else if(quiz.ans[q.id]===q.a){sc+=p;by[s].sc+=p;by[s].ok++}else{sc-=n;by[s].sc-=n;by[s].wr++}});
 const f=x=>Math.round(x*100)/100;
 return `<div class="card" style="margin-bottom:14px"><p class="eye">Exam-style score (with negative marking)</p><h2 style="margin:4px 0">${f(sc)} / ${f(mx)} marks</h2>
 <div style="overflow-x:auto;margin-top:10px"><table class="xpt"><thead><tr><th>Section</th><th>✓</th><th>✗</th><th>Skipped</th><th>Marks</th></tr></thead><tbody>${Object.entries(by).map(([s,v])=>`<tr><td>${esc(s)}</td><td>${v.ok}</td><td>${v.wr}</td><td>${v.sk}</td><td><b>${f(v.sc)}</b> / ${f(v.mx)}</td></tr>`).join('')}</tbody></table></div></div>`+base};
const _xcss=document.createElement('style');_xcss.textContent='.xpt{width:100%;border-collapse:collapse;font-size:.92rem}.xpt th,.xpt td{padding:8px 6px;border-bottom:1px solid var(--line,#e3ecf7);text-align:left}.xpt th{font-size:.78rem;text-transform:uppercase;letter-spacing:.04em;color:var(--dim)}.xpt tr.tot td{font-weight:700;border-bottom:0}';document.head.appendChild(_xcss);

/* ============ BOARDS + SKILL EDUCATION (Kaushal Bodh / Kaushal Vikas) ============ */
const BOARDS=[['CBSE','CBSE (NCERT books)'],['CISCE','ICSE / ISC (CISCE)'],['IB','IB (International Baccalaureate)'],['CAIE','Cambridge (CAIE)'],['STATE','State Board'],['NIOS','NIOS (Open Schooling)']];
const STATE_BOARDS=[
 ['Andhra Pradesh','BSEAP – Board of Secondary Education, Andhra Pradesh (Class 10) · BIEAP – Board of Intermediate Education (Class 11–12)','https://bse.ap.gov.in'],
 ['Arunachal Pradesh','Directorate of School Education, Arunachal Pradesh (DSEAP) conducts state board exams; many schools follow CBSE','https://arpedu.in'],
 ['Assam','ASSEB – Assam State School Education Board (formed 2024 by merging SEBA and AHSEC)','https://asseb.in'],
 ['Bihar','BSEB – Bihar School Examination Board','https://biharboardonline.bihar.gov.in'],
 ['Chhattisgarh','CGBSE – Chhattisgarh Board of Secondary Education','https://cgbse.nic.in'],
 ['Goa','GBSHSE – Goa Board of Secondary and Higher Secondary Education','https://www.gbshse.info'],
 ['Gujarat','GSEB – Gujarat Secondary and Higher Secondary Education Board','https://www.gseb.org'],
 ['Haryana','BSEH (HBSE) – Board of School Education Haryana','https://bseh.org.in'],
 ['Himachal Pradesh','HPBOSE – Himachal Pradesh Board of School Education','https://hpbose.org'],
 ['Jammu and Kashmir','JKBOSE – Jammu and Kashmir Board of School Education','https://jkbose.nic.in'],
 ['Jharkhand','JAC – Jharkhand Academic Council','https://jac.jharkhand.gov.in'],
 ['Karnataka','KSEAB – Karnataka School Examination and Assessment Board (formerly KSEEB; SSLC & PUC)','https://kseab.karnataka.gov.in'],
 ['Kerala','KBPE – Kerala Board of Public Examinations (SSLC) · DHSE – Directorate of Higher Secondary Education','https://keralapareekshabhavan.in'],
 ['Madhya Pradesh','MPBSE – Board of Secondary Education, Madhya Pradesh','https://mpbse.nic.in'],
 ['Maharashtra','MSBSHSE – Maharashtra State Board of Secondary and Higher Secondary Education','https://mahahsscboard.in'],
 ['Manipur','BOSEM – Board of Secondary Education, Manipur · COHSEM – Council of Higher Secondary Education','https://bosem.in'],
 ['Meghalaya','MBOSE – Meghalaya Board of School Education','https://mbose.in'],
 ['Mizoram','MBSE – Mizoram Board of School Education','https://mbse.edu.in'],
 ['Nagaland','NBSE – Nagaland Board of School Education','https://nbsenl.edu.in'],
 ['Odisha','BSE Odisha – Board of Secondary Education · CHSE Odisha – Council of Higher Secondary Education','https://bseodisha.ac.in'],
 ['Punjab','PSEB – Punjab School Education Board','https://www.pseb.ac.in'],
 ['Rajasthan','RBSE – Board of Secondary Education, Rajasthan','https://rajeduboard.rajasthan.gov.in'],
 ['Sikkim','Most schools follow CBSE · BOSSE (Board of Open Schooling and Skill Education) for open schooling','https://www.bosse.ac.in'],
 ['Tamil Nadu','DGE TN – Directorate of Government Examinations, Tamil Nadu (State Board)','https://dge.tn.gov.in'],
 ['Telangana','BSE Telangana – Board of Secondary Education · TGBIE – Telangana Board of Intermediate Education (formerly TSBIE)','https://bse.telangana.gov.in'],
 ['Tripura','TBSE – Tripura Board of Secondary Education','https://tbse.tripura.gov.in'],
 ['Uttar Pradesh','UPMSP – Uttar Pradesh Madhyamik Shiksha Parishad','https://upmsp.edu.in'],
 ['Uttarakhand','UBSE – Uttarakhand Board of School Education','https://ubse.uk.gov.in'],
 ['West Bengal','WBBSE – West Bengal Board of Secondary Education · WBCHSE – West Bengal Council of Higher Secondary Education','https://wbbse.wb.gov.in'],
 ['Union Territories (Delhi, Chandigarh, Puducherry, Ladakh and others)','Most schools follow CBSE; Ladakh schools may follow JKBOSE or CBSE','https://www.cbse.gov.in']];
function boardNote(){const n=+String(pf.cls||'').replace(/\D/g,'');const b=pf.board||'CBSE';
 if(b==='CBSE')return'';
 if(b==='STATE'){const s=STATE_BOARDS.find(x=>x[0]===pf.sboard);return s?`🏫 <b>${esc(s[1])}</b> · <a href="${s[2]}" target="_blank" rel="noopener">Official website ↗</a>. Many state boards now use NCERT books for Science and Maths, so the NCERT chapters below may match yours. Board-specific chapters can be added in Admin.`:'Choose your state to see its board.'}
 const prog={CISCE:n?n<=10?'ICSE (Class '+n+')':'ISC (Class '+n+')':'ICSE up to Class 10, ISC for 11–12',IB:n?n<=5?'Primary Years Programme (PYP)':n<=10?'Middle Years Programme (MYP)':'Diploma Programme (DP)':'PYP · MYP · DP',CAIE:n?n<=6?'Cambridge Primary':n<=8?'Cambridge Lower Secondary':n<=10?'Cambridge IGCSE':'Cambridge International AS & A Level':'Primary · Lower Secondary · IGCSE · AS & A Level',NIOS:'NIOS Secondary (Class 10) / Senior Secondary (Class 12)'}[b];
 return `🏫 <b>${esc(prog)}</b>. The question bank currently follows NCERT/CBSE chapters. These cover most of the same concepts, but chapter names and order differ. ${esc(BOARDS.find(x=>x[0]===b)[1])}-specific chapters will be added.`}
/* Skill education subjects */
const KB='Kaushal Bodh (Skill Education)',KV='Kaushal Vikas (Skill Education)';
Object.assign(SUBJ,{[KB]:['🛠️','#B45309'],[KV]:['🛠️','#B45309']});
const _sf=subjectsFor;subjectsFor=function(c,stream){const n=+String(c).replace(/\D/g,'');const s=_sf(c,stream);
 if(n>=6&&n<=8)return[...s,KB];if(n===9)return[...s.filter(x=>x!=='Information Technology'),KV,'Information Technology'];return s};
Object.assign(CHAP['Class 6'],{[KB]:['Project 1: School Kitchen Garden','Project 2: Biodiversity Register','Project 3: Maker Skills','Project 4: Animation and Games','Project 5: School Museum','Project 6: Cooking without Fire']});
Object.assign(CHAP['Class 7'],{[KB]:['Project 1: Plant Nursery','Project 2: School Habitat Garden','Project 3: Tie and Dye','Project 4: AI Assistant','Project 5: Storytime with Puppets','Project 6: Family Health Handbook','Planning for Kaushal Mela']});
Object.assign(CHAP['Class 8'],{[KB]:['Project 1: Hydroponics: Growing Plants without Soil','Project 2: Feeding and Caring for Farm Animals','Project 3: Working with Wood and Bamboo','Project 4: Home Automation','Project 5: Water Audit for Water Management','Project 6: Creating Advertisements','Planning for Kaushal Mela']});
Object.assign(CHAP['Class 9'],{[KV]:['Introduction to Agricultural Practices','Rooftop Gardening','Precision Farming','Work with Life Forms – Additional Vocations','Shaping Materials','Construction','Apparel','Work with Machines and Materials – Additional Vocations','Personal and Lifestyle Services','Healthcare','Tourism','Work in Human Services – Additional Vocations']});
[6,7,8].forEach(n=>BOOKS[n][KB]='Kaushal Bodh – Vocational Education Activity Book');BOOKS[9][KV]='Kaushal Vikas – Skill Education Textbook (Code 444)';
/* A few starter questions for skill education (original) */
const SK=(c,subj,chap,q,o,a,ex)=>({id:'sk_'+(qid++),cls:'Class '+c,subj,chap,diff:'easy',lang:'en',q,o,a,ex,status:'Draft – needs teacher review',src:'Original practice question (Saurabh Eduverse)'});

/* Practice: board + state board menus before the class menu */
pf.board=pf.board||'CBSE';
const _prac3=V.practice;
V.practice=()=>{let h=_prac3();if(pf.mode==='exam')return h;
 const row=`<div class="row" style="margin-bottom:4px"><div>${dd('board','Board',BOARDS,'Select board').replace('<option value="">Select board</option>','')}</div>${pf.board==='STATE'?`<div>${dd('sboard','Your state',STATE_BOARDS.map(x=>[x[0],x[0]]),'Select state')}</div>`:''}</div>${boardNote()?`<div class="notice small" style="margin:8px 0">${boardNote()}</div>`:''}`;
 return h.replace('<div class="row">\n   <div><label for="dd_cls">',row+'<div class="row">\n   <div><label for="dd_cls">')};
/* Login: remember board */
const _login=V.login;V.login=()=>_login().replace('<label>Preferred language</label>',`<label>Board</label><select id="lBoard">${BOARDS.map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select><label>Preferred language</label>`);
const _doLogin=doLogin;doLogin=function(){const b=document.getElementById('lBoard');if(b){pf.board=b.value;store.set('board',b.value)}_doLogin()};
if(store.get('board',null))pf.board=store.get('board','CBSE');

/* ============ VIDEO HERO (background video: landscape on desktop, portrait on mobile) ============ */
const _homeV=V.home;
V.home=()=>{const h=_homeV();const i=h.indexOf('<section class="hero">');const j=h.indexOf('</section>',i)+10;if(i<0)return h;
 const old=h.slice(i,j);const m=old.match(/<div style="position:relative">([\s\S]*?)<\/div>\s*<img class="illus hlogo"/);const inner=m?m[1]:'';
 return h.slice(0,i)+`<section class="vhero" aria-label="Welcome">
  <video id="heroVid" class="vbg" muted loop playsinline preload="metadata" aria-hidden="true"></video>
  <div class="vshade"></div>
  <div class="vin">${inner}</div>
  <div class="vctl"><button class="vbtn vsnd pulse" id="vSound" onclick="heroSound()" aria-label="Unmute video">🔇 Tap for sound</button><button class="vbtn" id="vPlay" onclick="heroToggle()" aria-label="Pause video">Pause</button></div>
 </section>`+h.slice(j)};
function heroSrc(){const tall=matchMedia('(max-width: 820px) and (orientation: portrait)').matches;return tall?['media/hero_tall.mp4','media/poster_tall.jpg']:['media/hero_wide.mp4','media/poster_wide.jpg']}
function setupHero(){const v=document.getElementById('heroVid');if(!v)return;const [src,poster]=heroSrc();
 v.poster=poster;
 const conn=navigator.connection;if(conn&&conn.saveData){soundLabel();return}
 const start=()=>{
  if(!v.isConnected)return; /* speed: the home page swapped this video out; do not download it */
  if(v.dataset.src!==src){v.dataset.src=src;v.src=src}
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce){const p=v.play();if(p&&p.catch)p.catch(()=>{})}else{const b=document.getElementById('vPlay');if(b)b.textContent='Play'}soundLabel()};
 /* Video is ~3 MB: start it only after the page has finished loading, so text and images appear first */
 if(document.readyState==='complete')setTimeout(start,300);else addEventListener('load',()=>setTimeout(start,300),{once:true})}
function heroSound(){const v=document.getElementById('heroVid');if(!v)return;v.muted=!v.muted;store.set('heroSound',!v.muted);if(!v.muted){v.volume=.8;v.play().catch(()=>{})}soundLabel()}
function soundLabel(){const v=document.getElementById('heroVid'),b=document.getElementById('vSound');if(!v||!b)return;
 b.textContent=v.muted?'🔇 Tap for sound':'🔊 Mute';b.setAttribute('aria-label',v.muted?'Unmute video':'Mute video');b.classList.toggle('pulse',v.muted);b.classList.toggle('on',!v.muted)}
/* If the visitor turned sound on before, unmute on their first tap anywhere (browsers need a tap before playing sound) */
addEventListener('pointerdown',function once(){if(store.get('heroSound',false)){const v=document.getElementById('heroVid');if(v&&v.muted){v.muted=false;v.volume=.8;v.play().catch(()=>{});soundLabel()}}removeEventListener('pointerdown',once)},{passive:true});
function heroToggle(){const v=document.getElementById('heroVid');if(!v)return;const b=document.getElementById('vPlay');if(v.paused){v.play().catch(()=>{});b.textContent='Pause'}else{v.pause();b.textContent='Play'}}
const _renderV=render;render=function(){_renderV();setupHero()};
let _vr;addEventListener('resize',()=>{clearTimeout(_vr);_vr=setTimeout(setupHero,300)});

/* ============ PICTURE & ANIMATED QUESTIONS (Class 1–5) ============ */
const VQ=s=>`<div class="vq">${s}</div>`;
const EM=(e,n,cls='popin',size=34)=>`<div class="emrow" style="font-size:${size}px">${Array.from({length:n},(_,i)=>`<span class="${cls}" style="animation-delay:${i*.08}s">${e}</span>`).join('')}</div>`;
function svgClock(h,m){const ma=m*6,ha=(h%12)*30+m*.5;const ticks=Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<text x="${60+40*Math.sin(a)}" y="${64-40*Math.cos(a)}" font-size="10" text-anchor="middle" fill="currentColor">${i||12}</text>`}).join('');
 return `<svg viewBox="0 0 120 120" width="150" role="img" aria-label="clock"><circle cx="60" cy="60" r="54" fill="#fff" stroke="#2F8FE8" stroke-width="5"/>${ticks.replace(/currentColor/g,'#1B2A4E')}<line x1="60" y1="60" x2="60" y2="34" stroke="#1B2A4E" stroke-width="5" stroke-linecap="round" transform="rotate(${ha} 60 60)"/><line x1="60" y1="60" x2="60" y2="18" stroke="#E0A106" stroke-width="3" stroke-linecap="round" transform="rotate(${ma} 60 60)"/><line x1="60" y1="60" x2="60" y2="16" stroke="#DC2626" stroke-width="1" class="tick"/><circle cx="60" cy="60" r="4" fill="#1B2A4E"/></svg>`}
function svgPie(n,d,col='#7A5AF8'){let p='';for(let i=0;i<d;i++){const a0=i/d*2*Math.PI-Math.PI/2,a1=(i+1)/d*2*Math.PI-Math.PI/2;const x0=50+44*Math.cos(a0),y0=50+44*Math.sin(a0),x1=50+44*Math.cos(a1),y1=50+44*Math.sin(a1);
 p+=`<path d="M50 50 L${x0.toFixed(1)} ${y0.toFixed(1)} A44 44 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${i<n?col:'#fff'}" stroke="#1B2A4E" stroke-width="2" class="${i<n?'popin':''}" style="transform-origin:50px 50px;animation-delay:${i*.12}s"/>`}
 return `<svg viewBox="0 0 100 100" width="130" role="img" aria-label="fraction circle">${p}</svg>`}
function svgBar(n,d){return `<svg viewBox="0 0 ${d*30+4} 44" width="${Math.min(300,d*42)}" role="img" aria-label="fraction bar">${Array.from({length:d},(_,i)=>`<rect x="${2+i*30}" y="2" width="30" height="40" fill="${i<n?'#14B8A6':'#fff'}" stroke="#1B2A4E" stroke-width="2"/>`).join('')}</svg>`}
function svgCoins(list){return `<div class="emrow">${list.map((v,i)=>{const note=v>=10;return note?`<svg class="popin" style="animation-delay:${i*.15}s" viewBox="0 0 90 46" width="90"><rect x="2" y="2" width="86" height="42" rx="6" fill="${v===10?'#C4A484':'#B5D99C'}" stroke="#5B4636" stroke-width="2"/><circle cx="68" cy="23" r="12" fill="none" stroke="#5B4636" stroke-width="1.5"/><text x="28" y="30" font-size="18" font-weight="700" text-anchor="middle" fill="#3A2A1E">₹${v}</text></svg>`:`<svg class="popin" style="animation-delay:${i*.15}s" viewBox="0 0 50 50" width="54"><circle cx="25" cy="25" r="22" fill="${v===5?'#E8C15A':'#C9CED6'}" stroke="#7A6A3A" stroke-width="2"/><circle cx="25" cy="25" r="17" fill="none" stroke="#7A6A3A" stroke-width="1" stroke-dasharray="2 2"/><text x="25" y="31" font-size="15" font-weight="700" text-anchor="middle" fill="#3A2A1E">₹${v}</text></svg>`}).join('')}</div>`}
function svgBlocks(h,t,o){let s='',x=4;for(let i=0;i<h;i++){s+=`<g class="popin" style="animation-delay:${i*.12}s"><rect x="${x}" y="4" width="60" height="60" fill="#FDE68A" stroke="#B45309" stroke-width="2"/>${Array.from({length:9},(_,k)=>`<line x1="${x+6*(k+1)}" y1="4" x2="${x+6*(k+1)}" y2="64" stroke="#B45309" stroke-width=".5"/><line x1="${x}" y1="${4+6*(k+1)}" x2="${x+60}" y2="${4+6*(k+1)}" stroke="#B45309" stroke-width=".5"/>`).join('')}</g>`;x+=66}
 for(let i=0;i<t;i++){s+=`<g class="popin" style="animation-delay:${(h+i)*.12}s"><rect x="${x}" y="4" width="8" height="60" fill="#93C5FD" stroke="#1D4ED8" stroke-width="1.5"/></g>`;x+=12}
 x+=6;for(let i=0;i<o;i++){s+=`<rect class="popin" style="animation-delay:${(h+t+i)*.12}s" x="${x+(i%3)*10}" y="${44-Math.floor(i/3)*10}" width="8" height="8" fill="#86EFAC" stroke="#15803D" stroke-width="1.5"/>`}x+=34;
 return `<svg viewBox="0 0 ${x} 68" width="${Math.min(320,x*1.6)}" role="img" aria-label="place value blocks">${s}</svg>`}
function svgBars(data,unit=''){const max=Math.max(...data.map(d=>d[1]));const w=data.length*60+30;return `<svg viewBox="0 0 ${w} 150" width="${Math.min(340,w*1.3)}" role="img" aria-label="bar graph"><line x1="24" y1="10" x2="24" y2="120" stroke="#1B2A4E"/><line x1="24" y1="120" x2="${w}" y2="120" stroke="#1B2A4E"/>${[0,.5,1].map(f=>`<text x="20" y="${123-f*100}" font-size="9" text-anchor="end" fill="#5A6A8A">${Math.round(max*f)}</text>`).join('')}
 ${data.map((d,i)=>`<rect class="grow" style="animation-delay:${i*.15}s" x="${36+i*60}" y="${120-d[1]/max*100}" width="36" height="${d[1]/max*100}" rx="4" fill="${['#2F8FE8','#7A5AF8','#14B8A6','#E0A106'][i%4]}"/><text x="${54+i*60}" y="${114-d[1]/max*100}" font-size="10" text-anchor="middle" fill="#1B2A4E" font-weight="700">${d[1]}${unit}</text><text x="${54+i*60}" y="136" font-size="13" text-anchor="middle">${d[0]}</text>`).join('')}</svg>`}
const svgShape=t=>({circle:'<circle cx="50" cy="50" r="40" fill="#FCA5A5" stroke="#B91C1C" stroke-width="3"/>',triangle:'<polygon points="50,8 92,88 8,88" fill="#93C5FD" stroke="#1D4ED8" stroke-width="3"/>',square:'<rect x="12" y="12" width="76" height="76" fill="#86EFAC" stroke="#15803D" stroke-width="3"/>',rect:'<rect x="6" y="26" width="88" height="48" fill="#FDE68A" stroke="#B45309" stroke-width="3"/>'})[t];
const SHAPE=t=>`<svg class="spin-in" viewBox="0 0 100 100" width="120" role="img" aria-label="shape">${svgShape(t)}</svg>`;
const PLANT=`<svg viewBox="0 0 220 200" width="220" role="img" aria-label="plant with a part marked"><rect x="0" y="130" width="220" height="70" fill="#E7C9A0"/><path d="M110 130 V60" stroke="#15803D" stroke-width="6"/><ellipse cx="80" cy="80" rx="26" ry="11" fill="#22C55E" transform="rotate(-25 80 80)"/><ellipse cx="140" cy="70" rx="26" ry="11" fill="#22C55E" transform="rotate(25 140 70)"/><circle cx="110" cy="44" r="14" fill="#F472B6"/><circle cx="110" cy="44" r="5" fill="#FDE047"/><path d="M110 130 l-18 40 M110 130 l0 50 M110 130 l18 38 M100 150 l-14 10 M118 150 l14 12" stroke="#92400E" stroke-width="3" fill="none"/><path class="pulse-arrow" d="M190 165 L140 160" stroke="#DC2626" stroke-width="4" marker-end="url(#ah)"/><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#DC2626"/></marker></defs><text x="196" y="160" font-size="16" fill="#DC2626" font-weight="700">?</text></svg>`;
const RAIN=`<svg viewBox="0 0 160 120" width="170" role="img" aria-label="cloud with rain"><g class="floaty"><ellipse cx="60" cy="40" rx="30" ry="22" fill="#94A3B8"/><ellipse cx="95" cy="36" rx="32" ry="26" fill="#94A3B8"/><ellipse cx="80" cy="52" rx="44" ry="18" fill="#94A3B8"/></g>${[50,70,90,110,60,100].map((x,i)=>`<line class="drop" style="animation-delay:${i*.18}s" x1="${x}" y1="75" x2="${x-4}" y2="88" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>`).join('')}</svg>`;
const WCYCLE=`<svg viewBox="0 0 240 150" width="250" role="img" aria-label="water cycle"><rect x="0" y="110" width="240" height="40" fill="#3B82F6"/><circle class="spin-slow" cx="35" cy="30" r="18" fill="#FDE047" style="transform-origin:35px 30px"/><g class="floaty"><ellipse cx="170" cy="35" rx="40" ry="18" fill="#CBD5E1"/></g>${[60,80,100].map((x,i)=>`<path class="rise" style="animation-delay:${i*.4}s" d="M${x} 105 q6 -10 0 -20 q-6 -10 0 -20" stroke="#60A5FA" stroke-width="3" fill="none"/>`).join('')}<text x="58" y="128" font-size="11" fill="#fff" font-weight="700">sea</text><text x="74" y="50" font-size="22" fill="#DC2626" font-weight="800">?</text></svg>`;
const SEEDA=`<svg viewBox="0 0 160 120" width="170" role="img" aria-label="seed sprouting"><rect x="0" y="80" width="160" height="40" fill="#A16207"/><ellipse cx="80" cy="92" rx="12" ry="8" fill="#FDE68A" stroke="#92400E"/><path class="sprout" d="M80 86 V40" stroke="#16A34A" stroke-width="4"/><ellipse class="sprout" cx="70" cy="44" rx="10" ry="5" fill="#22C55E"/><ellipse class="sprout" cx="90" cy="44" rx="10" ry="5" fill="#22C55E"/><text x="12" y="30" font-size="20">💧</text><text x="125" y="30" font-size="20">☀️</text><text x="12" y="70" font-size="16">🌬️</text></svg>`;
const COMPASS=`<svg viewBox="0 0 120 120" width="140" role="img" aria-label="compass"><circle cx="60" cy="60" r="52" fill="#fff" stroke="#1B2A4E" stroke-width="3"/><g class="spin-in"><polygon points="60,14 68,60 60,52 52,60" fill="#DC2626"/><polygon points="60,106 68,60 60,68 52,60" fill="#94A3B8"/></g><text x="60" y="12" font-size="12" text-anchor="middle" font-weight="800" fill="#DC2626">N</text><text x="60" y="118" font-size="12" text-anchor="middle" font-weight="700" fill="#1B2A4E">S</text><text x="112" y="64" font-size="12" text-anchor="middle" font-weight="700" fill="#1B2A4E">?</text><text x="8" y="64" font-size="12" text-anchor="middle" font-weight="700" fill="#1B2A4E">W</text></svg>`;
function svgGrid(r,c,sr,sc){return `<svg viewBox="0 0 ${c*24+2} ${r*24+2}" width="${c*30}" role="img" aria-label="squared grid">${Array.from({length:r*c},(_,i)=>{const y=Math.floor(i/c),x=i%c;const on=y<sr&&x<sc;return `<rect class="${on?'popin':''}" style="animation-delay:${(y*sc+x)*.05}s" x="${1+x*24}" y="${1+y*24}" width="24" height="24" fill="${on?'#93C5FD':'#fff'}" stroke="#1B2A4E" stroke-width="1"/>`}).join('')}</svg>`}
function svgAngle(deg){const a=deg*Math.PI/180,vx=deg>90?70:20,L=deg>90?55:90;return `<svg viewBox="0 0 130 100" width="150" role="img" aria-label="angle"><line x1="${vx}" y1="85" x2="125" y2="85" stroke="#1B2A4E" stroke-width="4" stroke-linecap="round"/><line class="swing" x1="${vx}" y1="85" x2="${(vx+L*Math.cos(a)).toFixed(1)}" y2="${(85-L*Math.sin(a)).toFixed(1)}" stroke="#2F8FE8" stroke-width="4" stroke-linecap="round" style="transform-origin:${vx}px 85px;--a:${deg}deg"/>${deg===90?`<rect x="${vx}" y="69" width="16" height="16" fill="none" stroke="#DC2626" stroke-width="2"/>`:`<path d="M${vx+22} 85 A22 22 0 0 0 ${(vx+22*Math.cos(a)).toFixed(1)} ${(85-22*Math.sin(a)).toFixed(1)}" fill="none" stroke="#DC2626" stroke-width="2"/>`}<circle cx="${vx}" cy="85" r="4" fill="#1B2A4E"/></svg>`}
const PENCILS=`<svg viewBox="0 0 220 90" width="230" role="img" aria-label="two pencils"><g class="slide"><rect x="10" y="12" width="110" height="16" fill="#FACC15" stroke="#854D0E"/><polygon points="120,12 140,20 120,28" fill="#FDE68A" stroke="#854D0E"/><text x="0" y="25" font-size="12" font-weight="700">A</text></g><g class="slide" style="animation-delay:.2s"><rect x="10" y="56" width="170" height="16" fill="#60A5FA" stroke="#1E3A8A"/><polygon points="180,56 200,64 180,72" fill="#FDE68A" stroke="#1E3A8A"/><text x="0" y="69" font-size="12" font-weight="700">B</text></g></svg>`;
const NUMLINE=(start,step,n)=>{const end=start+step*(n+1);const W=300;const sx=v=>20+(v-start)/(end-start)*(W-40);return `<svg viewBox="0 0 ${W} 80" width="${W}" role="img" aria-label="number line"><line x1="10" y1="55" x2="${W-10}" y2="55" stroke="#1B2A4E" stroke-width="2"/>${Array.from({length:n+2},(_,i)=>{const v=start+i*step;return `<line x1="${sx(v)}" y1="50" x2="${sx(v)}" y2="60" stroke="#1B2A4E"/><text x="${sx(v)}" y="74" font-size="11" text-anchor="middle">${i<=n?v:'?'}</text>`}).join('')}${Array.from({length:n},(_,i)=>`<path class="hop" style="animation-delay:${i*.35}s" d="M${sx(start+i*step)} 50 Q${(sx(start+i*step)+sx(start+(i+1)*step))/2} 14 ${sx(start+(i+1)*step)} 50" fill="none" stroke="#7A5AF8" stroke-width="2.5"/>`).join('')}</svg>`};
const IMGQ=(c,subj,chap,diff,q,vis,o,a,ex)=>({id:'iq_'+(qid++),cls:'Class '+c,subj,chap,diff,type:'Picture',lang:subj==='Hindi'?'hi':'en',q:q+VQ(vis),o,a,ex,status:'Draft – needs teacher review',src:'Original picture question (Saurabh Eduverse)'});
const EVS='EVS (The World Around Us)';

/* ===== Kid mode: instant feedback with animations for Class 1–5 quizzes ===== */
const _sq=startQuiz;startQuiz=function(...a){_sq(...a);if(quiz&&quiz.items.every(q=>/^Class [1-5]$/.test(q.cls))){quiz.kid=true;render()}};
const _pick=pick;pick=function(k){if(quiz&&quiz.kid){const id=quiz.items[quiz.i].id;if(id in quiz.ans)return;quiz.ans[id]=k;render();return}_pick(k)};
const _vq=V.quiz;V.quiz=()=>{let h=_vq();if(!quiz||quiz.done||!quiz.kid)return h;const q=quiz.items[quiz.i];if(!(q.id in quiz.ans))return h;
 const ok=quiz.ans[q.id]===q.a;let k=-1;
 h=h.replace(/<button class="opt ([^"]*)" onclick="pick\((\d)\)">/g,(m,c,n)=>{n=+n;const cls=n===q.a?'right':n===quiz.ans[q.id]?'wrong':'';return `<div class="opt ${cls}" style="cursor:default">`}).replace(/<\/span><\/button>/g,'</span></div>');
 const fb=`<div class="kidfb ${ok?'ok':'no'}"><div class="kidemo">${ok?'🌟':'💪'}</div><div><b>${ok?['Well done!','Super!','Excellent!','You got it!'][quiz.i%4]:'Nice try! The correct answer is '+'ABCD'[q.a]+'.'}</b><p class="small" style="margin-top:4px">${q.ex}</p></div>${ok?'<div class="confetti">'+Array.from({length:14},(_,i)=>`<i style="left:${(i*7.3)%100}%;animation-delay:${(i%5)*.08}s;background:${['#F6C343','#2F8FE8','#7A5AF8','#14B8A6','#F472B6'][i%5]}"></i>`).join('')+'</div>':''}</div>`;
 return h.replace('<div class="row" style="margin-top:14px">',fb+'<div class="row" style="margin-top:14px">')};

/* admin PIN check: only a SHA-256 hash of the default PIN is in the public code */
function sha256s(ascii){var i,j;function rr(v,a){return(v>>>a)|(v<<(32-a))}var mw=Math.pow(2,32),res='',words=[],bl=ascii.length*8,hash=[],k=[],pc=0,isC={};
 for(var c=2;pc<64;c++){if(!isC[c]){for(i=0;i<313;i+=c)isC[i]=c;hash[pc]=(Math.pow(c,.5)*mw)|0;k[pc++]=(Math.pow(c,1/3)*mw)|0}}
 hash=hash.slice(0,8);ascii+='\x80';while(ascii.length%64-56)ascii+='\x00';for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);if(j>>8)return '';words[i>>2]|=j<<((3-i)%4)*8}
 words[words.length]=((bl/mw)|0);words[words.length]=bl;
 for(j=0;j<words.length;){var w=words.slice(j,j+=16),old=hash;hash=hash.slice(0,8);for(i=0;i<64;i++){var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4];
  var t1=hash[7]+(rr(e,6)^rr(e,11)^rr(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(rr(w15,7)^rr(w15,18)^(w15>>>3))+w[i-7]+(rr(w2,17)^rr(w2,19)^(w2>>>10)))|0);
  var t2=(rr(a,2)^rr(a,13)^rr(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0}for(i=0;i<8;i++)hash[i]=(hash[i]+old[i])|0}
 for(i=0;i<8;i++)for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;res+=((b<16)?0:'')+b.toString(16)}return res}
const PIN_HASH='af7b703f4db6a0aba5c8bfd78f267e9f94fa4b6f2a1c1ab8ec8ca8215769cc8d';
function pinOk(p){const own=store.get('pin',null);if(own&&own!=='1234')return p===own;return sha256s(String(p||''))===PIN_HASH}

/* ============ SIGN UP / LOG IN (Google · Phone OTP · Email) ============
   Real Google, phone-OTP and email verification use Firebase Authentication once its config is pasted in Admin → Integrations
   and the site is hosted on your own domain. Until then, email + password works in "local test mode" (accounts stay in this browser). */
let authTab='login',authMsg='',phoneStep=0,fbReady=false,fbConfirm=null;
/* Site-wide Firebase web config (public values, safe to ship). Filled in once the owner creates the Firebase project. */
const FB_SITE={apiKey:"AIzaSyCAZx2J_58BTh1Wu-hZ_LeOgE40ps2VUDU",authDomain:"saurabh-eduverse.firebaseapp.com",projectId:"saurabh-eduverse",storageBucket:"saurabh-eduverse.firebasestorage.app",messagingSenderId:"470720660139",appId:"1:470720660139:web:f7f1d01305c3a1f34cedee",measurementId:"G-ERR5MT9176"};
const fbCfg=()=>store.get('firebaseCfg',null)||FB_SITE;
function fbParse(t){t=String(t||'');const m=t.match(/\{[\s\S]*\}/);if(!m)throw 0;let j=m[0].replace(/(^|\s)\/\/.*$/gm,'').replace(/([{,]\s*)([A-Za-z_]\w*)\s*:/g,'$1"$2":').replace(/'/g,'"').replace(/,\s*}/g,'}');const c=JSON.parse(j);if(!c.apiKey||!c.authDomain)throw 0;return c}
async function sha(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return'x'+h}}
function loadFirebase(){return new Promise((res,rej)=>{if(window.firebase&&firebase.auth)return res();const c=fbCfg();if(!c)return rej('not configured');
 const add=src=>new Promise((ok,bad)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=bad;document.head.appendChild(s)});
 add('https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-app-compat.js').then(()=>add('https://cdn.jsdelivr.net/npm/firebase@10.12.2/firebase-auth-compat.js')).then(()=>{if(!firebase.apps.length)firebase.initializeApp(c);fbReady=true;res()}).catch(rej)})}
function finishLogin(u){authTab='login';phoneStep=0;store.set('user',{...u,admin:false});if(u.lang)store.set('lang',u.lang);if(u.board){pf.board=u.board;store.set('board',u.board)}authMsg='';go('home');alert('Welcome, '+u.name.split(' ')[0]+'! 🎉')}
function setAuthMsg(m,type='warn'){authMsg=`<div class="notice small ${type==='ok'?'t':''}" style="margin:10px 0">${m}</div>`;const el=document.getElementById('aMsg');if(el){el.innerHTML=authMsg;el.scrollIntoView&&el.scrollIntoView({block:'nearest'})}else render()}
let lastPhone='';
const NOTCFG=w=>`<b>${w} sign-in is not configured yet.</b> It needs a free Firebase project${w==='Phone OTP'?' (plus SMS billing and DLT registration for India)':''}. The owner can set it up in <b>Admin → Integrations</b>. For now, please use email sign-up below.`;
async function authGoogle(){if(!fbCfg())return setAuthMsg(NOTCFG('Google'));try{await loadFirebase();const r=await firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider());const x=r.user;finishLogin({name:x.displayName||x.email,email:x.email,provider:'google',uid:x.uid,goal:'',lang:store.get('lang','en'),board:pf.board})}catch(e){setAuthMsg('Google sign-in could not complete: '+esc(e.message||e))}}
async function authPhoneSend(){const ph=(document.getElementById('aPhone').value||'').replace(/\s/g,'');if(!/^\+?\d{10,13}$/.test(ph))return setAuthMsg('Please enter a valid mobile number, e.g. +91 98765 43210.');
 if(!fbCfg())return setAuthMsg(NOTCFG('Phone OTP'));try{await loadFirebase();window.recaptchaVerifier=window.recaptchaVerifier||new firebase.auth.RecaptchaVerifier('recap',{size:'invisible'});lastPhone=ph;fbConfirm=await firebase.auth().signInWithPhoneNumber(ph.startsWith('+')?ph:'+91'+ph,window.recaptchaVerifier);phoneStep=1;render();setAuthMsg('OTP sent to '+esc(ph)+'.','ok')}catch(e){setAuthMsg('Could not send OTP: '+esc(e.message||e))}}
async function authPhoneVerify(){const code=document.getElementById('aOtp').value.trim();if(!fbConfirm)return;try{const r=await fbConfirm.confirm(code);finishLogin({name:document.getElementById('aPName')?.value||r.user.phoneNumber,phone:r.user.phoneNumber,provider:'phone',uid:r.user.uid,lang:store.get('lang','en'),board:pf.board})}catch(e){setAuthMsg('Wrong or expired OTP. Please try again.')}}
async function authEmail(){const email=document.getElementById('aEmail').value.trim().toLowerCase(),pw=document.getElementById('aPw').value;
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))return setAuthMsg('Please enter a valid email address.');if(pw.length<6)return setAuthMsg('Password must be at least 6 characters.');
 if(authTab==='signup'){const name=document.getElementById('aName').value.trim();if(!name)return setAuthMsg('Please enter your name.');
  const minor=document.getElementById('aMinor').checked,consent=document.getElementById('aConsent')?.checked;if(minor&&!consent)return setAuthMsg('Students under 18 need a parent or guardian to tick the consent box.');
  const prof={name,email,goal:document.getElementById('aGoal').value,board:document.getElementById('aBoard').value,lang:document.getElementById('aLang').value,minor,provider:'email'};
  if(fbCfg()){try{await loadFirebase();const r=await firebase.auth().createUserWithEmailAndPassword(email,pw);await r.user.updateProfile({displayName:name});await r.user.sendEmailVerification();finishLogin({...prof,uid:r.user.uid});setTimeout(()=>alert('A verification link has been sent to '+email),1500)}catch(e){setAuthMsg(esc(e.message||e))}return}
  const acc=store.get('accounts',{});if(acc[email])return setAuthMsg('An account with this email already exists. Please log in.');acc[email]={...prof,hash:await sha(email+':'+pw),created:Date.now()};store.set('accounts',acc);finishLogin(prof)}
 else{if(fbCfg()){try{await loadFirebase();const r=await firebase.auth().signInWithEmailAndPassword(email,pw);finishLogin({name:r.user.displayName||email,email,provider:'email',uid:r.user.uid,lang:store.get('lang','en'),board:pf.board})}catch(e){setAuthMsg('Wrong email or password.')}return}
  const a=store.get('accounts',{})[email];if(!a||a.hash!==await sha(email+':'+pw))return setAuthMsg('Wrong email or password. New here? Tap “Sign up”.');finishLogin(a)}}
async function authForgot(){const email=(document.getElementById('aEmail').value||'').trim();if(!email)return setAuthMsg('Type your email above first, then tap “Forgot password?”.');
 if(fbCfg()){try{await loadFirebase();await firebase.auth().sendPasswordResetEmail(email);setAuthMsg('Password reset link sent to '+esc(email)+'.','ok')}catch(e){setAuthMsg(esc(e.message||e))}}
 else setAuthMsg('Password reset by email needs Firebase (Admin → Integrations). In local test mode, ask your teacher to reset your account.')}
function adminLogin(){if((store.get('pinLock',0)||0)>Date.now())return render();const pin=document.getElementById('aPin').value;if(!pinOk(pin)){const n=(store.get('pinFails',0)||0)+1;store.set('pinFails',n);if(n>=5){store.set('pinLock',Date.now()+60000);store.set('pinFails',0);setTimeout(render,61000);authMsg='';return render()}return setAuthMsg('Wrong admin PIN. '+(5-n)+' attempt(s) left.')}store.set('pinFails',0);authTab='login';authMsg='';store.set('user',{name:'Admin',admin:true,provider:'pin'});go('admin')}
function setTab(t){authTab=t;authMsg='';phoneStep=0;render()}
V.login=()=>{const b=db.brand(),cfg=!!fbCfg(),su=authTab==='signup';
 if(authTab==='admin'){const lk=Math.max(0,Math.ceil(((store.get('pinLock',0)||0)-Date.now())/1000));return `<div class="ascene"><div class="adl"></div><div class="adr"></div><span class="aorb o1"></span><span class="aorb o2"></span><span class="aorb o3"></span>
 <div class="acard"><div style="text-align:center"><img src="${b.logoFull||LOGO_FULL}" alt="logo" class="alogo"><div class="abadge">🛡️ ADMIN ACCESS</div><h2 class="ahead">Admin Login</h2><div class="asub"><i></i><span>For the ${esc(b.name)} team</span><i></i></div></div>
 <div id="aMsg" role="alert">${authMsg}</div>
 <label class="alab">Admin PIN</label><div class="ainp"><svg class="ai" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#475A84" stroke-width="1.8"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg><input id="aPin" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Enter your admin PIN" onkeydown="if(event.key==='Enter')adminLogin()" ${lk?'disabled':''}><button type="button" class="aeye" aria-label="Show PIN" onclick="const i=document.getElementById('aPin');i.type=i.type==='password'?'text':'password'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#475A84" stroke-width="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div>
 ${lk?`<div class="notice small" style="margin-top:10px">Too many wrong attempts. Please wait ${lk} seconds.</div>`:''}
 <button class="amain" onclick="adminLogin()" ${lk?'disabled style="opacity:.6"':''}>Enter Admin Panel <span>→</span></button>
 <ul class="aadmi"><li>📝 Add &amp; review questions, exams and notes</li><li>🎨 Change logo, name and colours</li><li>🔐 Set up Google sign-in (Firebase)</li></ul>
 <p class="anew"><a href="#" onclick="event.preventDefault();setTab('login')">← Back to student login</a></p>
 </div><div class="aped"></div></div>`}
 const IM='<svg class="ai" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#475A84" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
 IL='<svg class="ai" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#475A84" stroke-width="1.8"><rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V7.5a4 4 0 018 0v3"/><circle cx="12" cy="15.5" r="1.2" fill="#475A84"/></svg>',
 IU='<svg class="ai" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#475A84" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 EYE='<button type="button" class="aeye" aria-label="Show password" onclick="const i=document.getElementById(\'aPw\');i.type=i.type===\'password\'?\'text\':\'password\'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#475A84" stroke-width="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>';
 return `<div class="ascene"><div class="adl"></div><div class="adr"></div><span class="aorb o1"></span><span class="aorb o2"></span><span class="aorb o3"></span>
 <div class="acard"><div style="text-align:center"><img src="${b.logoFull||LOGO_FULL}" alt="logo" class="alogo"><h2 class="ahead">${su?'Create account':'Welcome back'}</h2><div class="asub"><i></i><span>${su?'Join '+esc(b.name)+' today':'Your learning journey starts here'}</span><i></i></div></div>
 <div class="atabs2"><button class="${!su?'on':''}" onclick="setTab('login')">Log in</button><button class="${su?'on':''}" onclick="setTab('signup')">✨ Sign up</button></div>
 <div id="aMsg" role="alert">${authMsg}</div>
 <button class="agbtn" onclick="authGoogle()"><svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg><span class="gsep"></span>Continue with Google ${cfg?'':'<span class="tag nc">Not configured</span>'}</button>
 <div class="aor"><span>or continue with email</span></div>
 ${su?`<label class="alab">Full name</label><div class="ainp">${IU}<input id="aName" autocomplete="name" placeholder="Your full name"></div>`:''}
 <label class="alab">Email address</label><div class="ainp">${IM}<input id="aEmail" type="email" autocomplete="email" placeholder="you@example.com"></div>
 <label class="alab">Password</label><div class="ainp">${IL}<input id="aPw" type="password" autocomplete="${su?'new-password':'current-password'}" placeholder="At least 6 characters">${EYE}</div>
 ${su?'':'<p class="afgt"><a href="#" onclick="event.preventDefault();authForgot()">Forgot password?</a></p>'}
 ${su?`<div class="row"><div><label class="alab">Class or exam goal</label><input class="aplain" id="aGoal" placeholder="e.g. Class 8 / NEET"></div><div><label class="alab">Board</label><select class="aplain" id="aBoard">${BOARDS.map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></div></div>
  <label class="alab">Preferred language</label><select class="aplain" id="aLang">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${store.get('lang','en')===k?'selected':''}>${v}</option>`).join('')}</select>
  <label class="chk"><input type="checkbox" id="aMinor" onchange="document.getElementById('consentBox').classList.toggle('hide',!this.checked)"> I am under 18</label>
  <div id="consentBox" class="hide notice small"><label class="chk" style="margin:0"><input type="checkbox" id="aConsent"> <span><b>Parent / guardian:</b> I agree to my child using ${esc(b.name)}. Only the name, class, board and language are stored.</span></label></div>`:''}
 <button class="amain" onclick="authEmail()">${su?'Create account':'Log in'} <span>→</span></button>
 <p class="anew">${su?'Already have an account? <a href="#" onclick="event.preventDefault();setTab(\'login\')">Log in</a>':'New here? <a href="#" onclick="event.preventDefault();setTab(\'signup\')">Create an account</a>'}</p>
 ${cfg?'':`<div class="notice small" style="margin-top:12px"><b>🧪 Local test mode.</b> Google sign-in needs Firebase (Admin → Integrations). Email accounts are saved <b>only in this browser</b>.</div>`}
 <p class="aadm"><a href="#" onclick="event.preventDefault();setTab('admin')">🛡️ Teacher / Admin login</a></p>
 </div><div class="aped"></div></div>`};
/* Integrations: paste Firebase config */
const _aint=A.integrations;A.integrations=()=>_aint()+`<div class="card" style="margin-top:14px"><h3>🔐 Sign-in setup (Firebase)</h3>
 <p class="small dim">Status: ${fbCfg()?'<span class="tag ok">Config saved</span>':'<span class="tag nc">Not configured</span>'}</p>
 <ol class="small" style="line-height:1.7"><li>Go to <a href="https://console.firebase.google.com" target="_blank" rel="noopener">console.firebase.google.com</a> → <b>Add project</b> (free Spark plan is enough for Google & email).</li>
 <li><b>Build → Authentication → Get started</b>. Enable <b>Google</b> and <b>Email/Password</b>.</li>
 <li><b>Project settings → Your apps → Web app (&lt;/&gt;)</b>. Copy the <code>firebaseConfig</code> object and paste it below.</li>
 <li>In <b>Authentication → Settings → Authorized domains</b>, add the domain where you host the site.</li></ol>
 <div class="notice small">Add <b>${esc(location.hostname||'your site domain')}</b> to Authorized domains. A config saved here works only in this browser; send it to your developer to switch it on for every student.</div>
 <label>firebaseConfig (JSON)</label><textarea id="fbcfg" rows="6" placeholder='{"apiKey":"…","authDomain":"…","projectId":"…","appId":"…"}'>${fbCfg()?esc(JSON.stringify(fbCfg(),null,1)):''}</textarea>
 <br><br><button class="btn p sm" onclick="try{const c=fbParse(fbcfg.value);store.set('firebaseCfg',c);alert('Saved');render()}catch(e){alert('Please paste the firebaseConfig with apiKey and authDomain')}">Save config</button> ${fbCfg()?'<button class="btn red sm" onclick="store.set(\'firebaseCfg\',null);render()">Remove</button>':''}
 <p class="small dim" style="margin-top:10px">Local test accounts in this browser: <b>${Object.keys(store.get('accounts',{})).length}</b></p></div>`;

/* ============ MESSAGE FROM THE FOUNDER + FEEDBACK ============ */
let fbStars=0;
const FOUNDER_MSG=`
<p>Dear students, parents and fellow teachers,</p>
<p>Every day in my classroom I meet students who are curious, hard-working and full of dreams. Yet so many of them ask me the same question: <i>“Sir, where can I practise properly?”</i> Good practice material is scattered across books, websites and expensive coaching. Some of it is outdated. Some of it is not in a language they are comfortable with. And very little of it tells a student <b>where</b> they are going wrong.</p>
<p>That question stayed with me, and <b>Saurabh Eduverse</b> is my answer to it.</p>
<p>I built this platform with one simple belief: <b>every child deserves a fair chance to practise, make mistakes, and grow, no matter which class, board, state or language they come from.</b> Whether you are a Class 1 child counting apples, a Class 10 student preparing for boards, or an aspirant chasing NEET, JEE, SSC or your State PSC, this is your space.</p>
<p>My idea is to make learning feel less like pressure and more like progress: chapter-wise practice from the new NCERT books, clear explanations for every answer, mock tests built on official exam patterns, and a progress page that shows you exactly what to work on next. Every question is checked carefully, and each one clearly shows whether a teacher has reviewed it yet, because accuracy matters more than numbers.</p>
<p>This is only the beginning. Saurabh Eduverse will keep growing with more questions, more languages and more exams, and it will grow best with <b>you</b>. Please use it, tell your friends about it, and most importantly, tell me what you think. Your feedback will shape every update.</p>
<p>Keep asking questions. Keep practising. And never stop believing in yourself.</p>`;
function setStars(n){fbStars=n;document.querySelectorAll('.stars button').forEach((b,i)=>{b.classList.toggle('on',i<n);b.setAttribute('aria-pressed',i<n)});const l=document.getElementById('starLbl');if(l)l.textContent=['Tap to rate','Needs work','Okay','Good','Very good','Loved it! ❤️'][n]}
function sendFeedback(){const t=document.getElementById('fbText').value.trim(),n=document.getElementById('fbName').value.trim(),r=document.getElementById('fbRole').value;
 if(!fbStars&&!t)return alert('Please give a star rating or write a few words.');
 const list=store.get('feedback',[]);list.unshift({at:Date.now(),stars:fbStars,text:t,name:n||'Anonymous',role:r,user:(db.user()||{}).name||''});store.set('feedback',list.slice(0,500));
 document.getElementById('fbForm').innerHTML=`<div class="kidfb ok" style="margin:0"><div class="kidemo">🙏</div><div><b>Thank you${n?', '+esc(n.split(' ')[0]):''}!</b><p class="small" style="margin-top:4px">Your feedback means a lot to me. I read every message and use it to make Saurabh Eduverse better. — Saurabh Sir</p></div></div>`;fbStars=0}
const _homeF=V.home;V.home=()=>_homeF()+`<section class="founder reveal" aria-labelledby="fmTitle">
 <div class="fphoto"><div class="fblob"></div><div class="fdots"></div><div class="fframe"><img src="media/founder-2.jpg" alt="Saurabh Sharma, Founder of Saurabh Eduverse" loading="lazy"><div class="ftag"><b>Saurabh Sharma</b><span>Founder · PGT Physics</span></div></div></div>
 <div class="fmsg"><p class="eye">A message from the founder</p><h2 id="fmTitle">“Every child deserves a fair chance to practise, make mistakes, and grow.”</h2>
  <div class="fbody">${FOUNDER_MSG}</div>
  <div class="fsign"><span class="sig">Saurabh Sharma</span><small>Founder, ${esc(db.brand().name)} · PGT Physics</small></div>
  <a class="ytlink" href="https://www.youtube.com/@saurabhsEduverse" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.6 15.6 15.8 12 9.6 8.4z"/></svg><span>Saurabh Eduverse on YouTube</span></a>
 </div></section>
 <section class="card reveal fbcard fb2" id="feedback"><div class="fbtop"><div style="flex:1;min-width:0"><span class="fbpill">YOUR VOICE MATTERS</span><h2 class="fbh">Help us make learning better</h2><div class="fbline"></div></div><svg class="fbart" viewBox="0 0 200 130" aria-hidden="true"><defs><linearGradient id="fbp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E7EEFA"/></linearGradient><linearGradient id="fbs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#E3A72F"/></linearGradient></defs><path d="M100 112 L14 118 L8 108 L100 102 L192 108 L186 118Z" fill="#1D4ED8"/><path d="M100 104 C78 76 48 68 14 74 L14 108 C48 102 78 104 100 110Z" fill="url(#fbp)" stroke="#BFD0EA"/><path d="M100 104 C122 76 152 68 186 74 L186 108 C152 102 122 104 100 110Z" fill="url(#fbp)" stroke="#BFD0EA"/><g stroke="#D5E1F2" fill="none"><path d="M28 84 C56 80 80 84 94 96"/><path d="M28 92 C56 88 80 92 94 102"/><path d="M172 84 C144 80 120 84 106 96"/><path d="M172 92 C144 88 120 92 106 102"/></g><path d="M118 22 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2z" fill="url(#fbs)"/><g stroke="#E3A72F" stroke-width="3" stroke-linecap="round"><line x1="98" y1="22" x2="104" y2="28"/><line x1="118" y1="6" x2="118" y2="13"/><line x1="140" y1="16" x2="134" y2="22"/></g></svg></div>
 <p class="dim fbsub">Share your feedback or suggestion to help us make Saurabh Eduverse even better for you.</p>
 <div id="fbForm"><label for="fbText">Your feedback or suggestion</label><textarea id="fbText" rows="4" placeholder="e.g. I loved the picture questions! Please add more Class 10 Maths mock tests…"></textarea>
  <div class="fbrow"><div><label for="fbName">Your name (optional)</label><input id="fbName" autocomplete="name" placeholder="Enter your name"></div><div><label for="fbRole">I am a…</label><div class="fbsel"><span aria-hidden="true">🎓</span><select id="fbRole"><option>Student</option><option>Parent</option><option>Teacher</option><option>Other</option></select></div></div></div>
  <button class="fbbtn" onclick="sendFeedback()"><span aria-hidden="true">→</span> Send feedback</button></div></section>`;
/* Admin: read feedback */
A.feedback=()=>{const f=store.get('feedback',[]);const avg=f.filter(x=>x.stars).length?(f.reduce((s,x)=>s+(x.stars||0),0)/f.filter(x=>x.stars).length).toFixed(1):'–';
 return `<div class="card"><h3>💌 Feedback (${f.length}) · Average rating ${avg} ★</h3><p class="small dim">Feedback is stored in this browser for now. With a cloud database (Admin → Integrations) it will arrive from every visitor.</p>
 ${f.length?`<div class="tbl"><table><tr><th>Date</th><th>Rating</th><th>From</th><th>Message</th></tr>${f.map(x=>`<tr><td>${new Date(x.at).toLocaleDateString()}</td><td style="color:#E0A106">${'★'.repeat(x.stars||0)}</td><td>${esc(x.name)}<br><small class="dim">${esc(x.role)}</small></td><td>${esc(x.text)}</td></tr>`).join('')}</table></div>`:'<p class="dim">No feedback yet.</p>'}</div>`};
const _adm=V.admin;V.admin=()=>_adm().replace("'integrations'].map","'integrations','feedback'].map").replace(/(<button class="btn [^"]*" style="flex:0" onclick="aTab='integrations';render\(\)">Integrations<\/button>)/,`$1<button class="btn ${aTab==='feedback'?'':'ghost'}" style="flex:0" onclick="aTab='feedback';render()">Feedback</button>`);

/* ================= LANGUAGE LEARNING HUB ================= */
/* code, native name, English name, group, speech locale, rtl, font family, tts override */
const LL_LANGS=[
['hi','हिन्दी','Hindi','in','hi-IN',0,'Noto Sans Devanagari'],
['en','English','English','in','en-IN',0,''],
['gu','ગુજરાતી','Gujarati','in','gu-IN',0,'Noto Sans Gujarati'],
['ur','اردو','Urdu','in','ur-IN',1,'Noto Nastaliq Urdu'],
['mr','मराठी','Marathi','in','mr-IN',0,'Noto Sans Devanagari'],
['bn','বাংলা','Bengali','in','bn-IN',0,'Noto Sans Bengali'],
['ta','தமிழ்','Tamil','in','ta-IN',0,'Noto Sans Tamil'],
['te','తెలుగు','Telugu','in','te-IN',0,'Noto Sans Telugu'],
['kn','ಕನ್ನಡ','Kannada','in','kn-IN',0,'Noto Sans Kannada'],
['ml','മലയാളം','Malayalam','in','ml-IN',0,'Noto Sans Malayalam'],
['pa','ਪੰਜਾਬੀ','Punjabi','in','pa-IN',0,'Noto Sans Gurmukhi'],
['or','ଓଡ଼ିଆ','Odia','in','or-IN',0,'Noto Sans Oriya'],
['as','অসমীয়া','Assamese','in','as-IN',0,'Noto Sans Bengali'],
['sa','संस्कृतम्','Sanskrit','in','sa-IN',0,'Noto Sans Devanagari','hi-IN'],
['fr','Français','French','f','fr-FR',0,''],
['es','Español','Spanish','f','es-ES',0,''],
['de','Deutsch','German','f','de-DE',0,''],
['ar','العربية','Arabic','f','ar-SA',1,'Noto Naskh Arabic'],
['ja','日本語','Japanese','f','ja-JP',0,'Noto Sans JP'],
['zh','中文（普通话）','Chinese (Mandarin)','f','zh-CN',0,'Noto Sans SC'],
['ko','한국어','Korean','f','ko-KR',0,'Noto Sans KR'],
['ru','Русский','Russian','f','ru-RU',0,''],
['it','Italiano','Italian','f','it-IT',0,''],
['pt','Português','Portuguese','f','pt-PT',0,'']];
const LLL=c=>LL_LANGS.find(x=>x[0]===c)||LL_LANGS[1];
const LL_LEVELS=[
 {id:'basic',icon:'🌱',c:'#14B8A6',cefr:'absolute beginner (CEFR A1)',lessons:['Alphabet & sounds – part 1','Alphabet & sounds – part 2','Numbers 1 to 20','Greetings & introducing yourself','Family & people','Common words: home & school','Colours, food & daily things','Simple sentences']},
 {id:'standard',icon:'🌿',c:'#2F8FE8',cefr:'elementary to intermediate (CEFR A2–B1)',lessons:['Present tense','Past tense','Future tense','Articles, gender & number','Prepositions & places','Conversation: shopping & money','Conversation: travel & directions','Reading short passages','Writing sentences & short notes']},
 {id:'advanced',icon:'🌳',c:'#7A5AF8',cefr:'upper-intermediate to advanced (CEFR B2–C1)',lessons:['Fluent speaking: giving opinions','Idioms & expressions','Formal letters & emails','Essay writing','Job & college interviews','Reading comprehension','Debate & discussion','Real-world reading: news & notices']}];

/* ---------- UI text in the learner's default language ---------- */
const LLUI={
en:{hub:'Language Learning Hub',hubS:'Learn any language through the language you already know.',step1:'Choose your default language',step1s:'The language you already know. All explanations will be in this language.',step2:'Choose the language you want to learn',indian:'Indian languages',foreign:'Foreign languages',change:'Change',learning:'You are learning',basic:'Basic',standard:'Standard',advanced:'Advanced',lesson:'Lesson',lessons:'lessons',locked:'Locked',done:'Completed',start:'Start',practice:'Practice',levelTest:'Level test',pass70:'Score 70% or more to unlock the next level',reading:'Reading',writing:'Writing',listening:'Listening',speaking:'Speaking',words:'Words & phrases',meaning:'Meaning',pron:'Say it like',play:'Listen',trace:'Trace the letter',check:'Check',clear:'Clear',typeAns:'Type your answer here',speakNow:'Tap the mic and say',youSaid:'You said',correct:'Correct! Well done.',wrong:'Not quite.',answer:'Correct answer',next:'Next',finish:'Finish',score:'Score',passed:'Passed! The next level is now unlocked.',failed:'Not passed yet. Practise the lessons again and retry.',xp:'XP',streak:'Day streak',saved:'Saved words',mistakes:'Mistakes',review:'Review mistakes',anytime:'Practice anytime',tutor:'Ask your doubt',tutorHi:'Ask me anything about {T}. I will answer in your language.',send:'Send',loading:'Preparing your lesson…',aiOff:'AI lessons are not available here',aiOffD:'Lessons for every language pair are created by AI. On this page the AI could not be reached. You can still try the sample lesson below.',sample:'Try a sample lesson',noWords:'No saved words yet. Tap ☆ on any word to save it.',noMist:'No mistakes to review. Great work!',needDone:'Complete at least one lesson first.',badge:'Badge earned',matchT:'Match the pairs',fillT:'Fill in the blank',transT:'Translate into {T}',listenT:'Listen and type what you hear',speakT:'Say this sentence',mcqT:'Choose the correct answer',micOff:'The microphone is not available here. Type the sentence instead.',traceGood:'Great tracing!',traceTry:'Try to follow the grey letter more closely.',checking:'Checking…',save:'Save word',passage:'Read the passage',showMeaning:'Show meaning',back:'Back',level:'Level',newQ:'New AI questions',draft:'AI-generated lesson. It may contain mistakes; teacher review is recommended.',stop:'Stop',retry:'Try again',sayIt:'Speak',finishLesson:'Lesson completed',xpGot:'XP earned',ask:'Type your question…',translating:'Setting up the app in your language…',levelDone:'Complete all lessons of this level to unlock the test.',err:'Something went wrong. Please try again.',busy:'Too many requests right now. Please wait a minute and try again.',or:'or type it',noAudio:'Audio is not available on this device.'},
hi:{hub:'भाषा शिक्षण केंद्र',hubS:'जो भाषा आप जानते हैं, उसी के ज़रिए कोई भी नई भाषा सीखिए।',step1:'अपनी डिफ़ॉल्ट भाषा चुनें',step1s:'वह भाषा जो आप पहले से जानते हैं। सारी समझाइश इसी भाषा में होगी।',step2:'वह भाषा चुनें जो आप सीखना चाहते हैं',indian:'भारतीय भाषाएँ',foreign:'विदेशी भाषाएँ',change:'बदलें',learning:'आप सीख रहे हैं',basic:'बेसिक',standard:'स्टैंडर्ड',advanced:'एडवांस्ड',lesson:'पाठ',lessons:'पाठ',locked:'बंद',done:'पूरा हुआ',start:'शुरू करें',practice:'अभ्यास',levelTest:'स्तर परीक्षा',pass70:'अगला स्तर खोलने के लिए 70% या उससे अधिक अंक लाएँ',reading:'पढ़ना',writing:'लिखना',listening:'सुनना',speaking:'बोलना',words:'शब्द और वाक्यांश',meaning:'मतलब',pron:'ऐसे बोलें',play:'सुनें',trace:'अक्षर के ऊपर लिखें',check:'जाँचें',clear:'मिटाएँ',typeAns:'अपना उत्तर यहाँ लिखें',speakNow:'माइक दबाएँ और बोलें',youSaid:'आपने कहा',correct:'सही! बहुत बढ़िया।',wrong:'थोड़ा सा ग़लत।',answer:'सही उत्तर',next:'आगे',finish:'समाप्त',score:'अंक',passed:'पास! अगला स्तर खुल गया है।',failed:'अभी पास नहीं हुए। पाठ दोबारा अभ्यास करें और फिर कोशिश करें।',xp:'XP',streak:'दिन लगातार',saved:'सहेजे गए शब्द',mistakes:'ग़लतियाँ',review:'ग़लतियाँ दोहराएँ',anytime:'कभी भी अभ्यास',tutor:'अपना सवाल पूछें',tutorHi:'{T} के बारे में कुछ भी पूछिए। मैं आपकी भाषा में जवाब दूँगा।',send:'भेजें',loading:'आपका पाठ तैयार हो रहा है…',aiOff:'यहाँ AI पाठ उपलब्ध नहीं हैं',aiOffD:'हर भाषा-जोड़ी के पाठ AI से बनते हैं। इस पेज पर AI से जुड़ नहीं पाए। नीचे दिया गया नमूना पाठ आज़मा सकते हैं।',sample:'नमूना पाठ आज़माएँ',noWords:'अभी कोई शब्द सहेजा नहीं गया। किसी भी शब्द पर ☆ दबाकर सहेजें।',noMist:'दोहराने के लिए कोई ग़लती नहीं। शाबाश!',needDone:'पहले कम से कम एक पाठ पूरा करें।',badge:'बैज मिला',matchT:'जोड़ियाँ मिलाएँ',fillT:'खाली जगह भरें',transT:'{T} में अनुवाद करें',listenT:'सुनें और जो सुना वह लिखें',speakT:'यह वाक्य बोलें',mcqT:'सही उत्तर चुनें',micOff:'यहाँ माइक उपलब्ध नहीं है। वाक्य टाइप कर दें।',traceGood:'बहुत अच्छा लिखा!',traceTry:'धूसर अक्षर के ठीक ऊपर लिखने की कोशिश करें।',checking:'जाँच हो रही है…',save:'शब्द सहेजें',passage:'अनुच्छेद पढ़ें',showMeaning:'मतलब देखें',back:'वापस',level:'स्तर',newQ:'नए AI प्रश्न',draft:'यह पाठ AI से बना है। इसमें ग़लती हो सकती है; शिक्षक से जाँच करवाना अच्छा रहेगा।',stop:'रोकें',retry:'फिर कोशिश करें',sayIt:'बोलें',finishLesson:'पाठ पूरा हुआ',xpGot:'XP मिले',ask:'अपना सवाल लिखें…',translating:'ऐप आपकी भाषा में तैयार हो रहा है…',levelDone:'परीक्षा खोलने के लिए इस स्तर के सभी पाठ पूरे करें।',err:'कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।',busy:'अभी बहुत अनुरोध हैं। एक मिनट रुककर फिर कोशिश करें।',or:'या टाइप करें',noAudio:'इस डिवाइस पर आवाज़ उपलब्ध नहीं है।'},
gu:{hub:'ભાષા શિક્ષણ કેન્દ્ર',hubS:'તમે જે ભાષા જાણો છો તેના દ્વારા કોઈ પણ નવી ભાષા શીખો.',step1:'તમારી ડિફૉલ્ટ ભાષા પસંદ કરો',step1s:'જે ભાષા તમે પહેલેથી જાણો છો. બધી સમજૂતી આ ભાષામાં હશે.',step2:'તમે શીખવા માંગો છો તે ભાષા પસંદ કરો',indian:'ભારતીય ભાષાઓ',foreign:'વિદેશી ભાષાઓ',change:'બદલો',learning:'તમે શીખી રહ્યા છો',basic:'બેઝિક',standard:'સ્ટાન્ડર્ડ',advanced:'એડવાન્સ્ડ',lesson:'પાઠ',lessons:'પાઠ',locked:'બંધ',done:'પૂર્ણ',start:'શરૂ કરો',practice:'અભ્યાસ',levelTest:'સ્તર કસોટી',pass70:'આગલું સ્તર ખોલવા 70% કે વધુ ગુણ મેળવો',reading:'વાંચન',writing:'લેખન',listening:'શ્રવણ',speaking:'બોલવું',words:'શબ્દો અને વાક્યાંશો',meaning:'અર્થ',pron:'આમ બોલો',play:'સાંભળો',trace:'અક્ષર પર લખો',check:'ચકાસો',clear:'ભૂંસો',typeAns:'તમારો જવાબ અહીં લખો',speakNow:'માઇક દબાવો અને બોલો',youSaid:'તમે બોલ્યા',correct:'સાચું! ખૂબ સરસ.',wrong:'થોડું ખોટું.',answer:'સાચો જવાબ',next:'આગળ',finish:'પૂરું કરો',score:'ગુણ',passed:'પાસ! આગલું સ્તર ખૂલી ગયું છે.',failed:'હજી પાસ નથી. પાઠ ફરી અભ્યાસ કરો અને ફરી પ્રયત્ન કરો.',xp:'XP',streak:'દિવસ સતત',saved:'સાચવેલા શબ્દો',mistakes:'ભૂલો',review:'ભૂલો ફરી જુઓ',anytime:'ગમે ત્યારે અભ્યાસ',tutor:'તમારો પ્રશ્ન પૂછો',tutorHi:'{T} વિશે કંઈ પણ પૂછો. હું તમારી ભાષામાં જવાબ આપીશ.',send:'મોકલો',loading:'તમારો પાઠ તૈયાર થઈ રહ્યો છે…',aiOff:'અહીં AI પાઠ ઉપલબ્ધ નથી',aiOffD:'દરેક ભાષા-જોડીના પાઠ AI બનાવે છે. આ પેજ પર AI સાથે જોડાણ થઈ શક્યું નહીં. નીચેનો નમૂના પાઠ અજમાવી શકો છો.',sample:'નમૂના પાઠ અજમાવો',noWords:'હજી કોઈ શબ્દ સાચવ્યો નથી. કોઈ પણ શબ્દ પર ☆ દબાવીને સાચવો.',noMist:'ફરી જોવા માટે કોઈ ભૂલ નથી. શાબાશ!',needDone:'પહેલાં ઓછામાં ઓછો એક પાઠ પૂરો કરો.',badge:'બેજ મળ્યો',matchT:'જોડી બનાવો',fillT:'ખાલી જગ્યા પૂરો',transT:'{T}માં અનુવાદ કરો',listenT:'સાંભળો અને જે સાંભળ્યું તે લખો',speakT:'આ વાક્ય બોલો',mcqT:'સાચો જવાબ પસંદ કરો',micOff:'અહીં માઇક ઉપલબ્ધ નથી. વાક્ય ટાઇપ કરો.',traceGood:'ખૂબ સરસ લખ્યું!',traceTry:'ભૂખરા અક્ષર પર બરાબર લખવાનો પ્રયત્ન કરો.',checking:'ચકાસણી થઈ રહી છે…',save:'શબ્દ સાચવો',passage:'ફકરો વાંચો',showMeaning:'અર્થ જુઓ',back:'પાછા',level:'સ્તર',newQ:'નવા AI પ્રશ્નો',draft:'આ પાઠ AI દ્વારા બનાવેલો છે. તેમાં ભૂલ હોઈ શકે; શિક્ષક પાસે ચકાસાવવું સારું.',stop:'રોકો',retry:'ફરી પ્રયત્ન કરો',sayIt:'બોલો',finishLesson:'પાઠ પૂરો થયો',xpGot:'XP મળ્યા',ask:'તમારો પ્રશ્ન લખો…',translating:'એપ તમારી ભાષામાં તૈયાર થઈ રહી છે…',levelDone:'કસોટી ખોલવા આ સ્તરના બધા પાઠ પૂરા કરો.',err:'કંઈક ખોટું થયું. કૃપા કરીને ફરી પ્રયત્ન કરો.',busy:'અત્યારે ઘણી વિનંતીઓ છે. એક મિનિટ પછી ફરી પ્રયત્ન કરો.',or:'અથવા ટાઇપ કરો',noAudio:'આ ઉપકરણ પર અવાજ ઉપલબ્ધ નથી.'},
ur:{hub:'زبان سیکھنے کا مرکز',hubS:'جو زبان آپ جانتے ہیں اسی کے ذریعے کوئی بھی نئی زبان سیکھیے۔',step1:'اپنی بنیادی زبان منتخب کریں',step1s:'وہ زبان جو آپ پہلے سے جانتے ہیں۔ تمام وضاحت اسی زبان میں ہوگی۔',step2:'وہ زبان منتخب کریں جو آپ سیکھنا چاہتے ہیں',indian:'ہندوستانی زبانیں',foreign:'غیر ملکی زبانیں',change:'تبدیل کریں',learning:'آپ سیکھ رہے ہیں',basic:'بنیادی',standard:'معیاری',advanced:'اعلیٰ',lesson:'سبق',lessons:'اسباق',locked:'بند',done:'مکمل',start:'شروع کریں',practice:'مشق',levelTest:'سطح کا امتحان',pass70:'اگلی سطح کھولنے کے لیے 70٪ یا زیادہ نمبر لائیں',reading:'پڑھنا',writing:'لکھنا',listening:'سننا',speaking:'بولنا',words:'الفاظ اور جملے',meaning:'مطلب',pron:'ایسے بولیں',play:'سنیں',trace:'حرف کے اوپر لکھیں',check:'جانچیں',clear:'مٹائیں',typeAns:'اپنا جواب یہاں لکھیں',speakNow:'مائیک دبائیں اور بولیں',youSaid:'آپ نے کہا',correct:'درست! بہت خوب۔',wrong:'تھوڑا سا غلط۔',answer:'درست جواب',next:'آگے',finish:'ختم',score:'نمبر',passed:'کامیاب! اگلی سطح کھل گئی ہے۔',failed:'ابھی کامیاب نہیں ہوئے۔ اسباق کی دوبارہ مشق کریں اور پھر کوشش کریں۔',xp:'XP',streak:'دن مسلسل',saved:'محفوظ الفاظ',mistakes:'غلطیاں',review:'غلطیاں دہرائیں',anytime:'کسی بھی وقت مشق',tutor:'اپنا سوال پوچھیں',tutorHi:'{T} کے بارے میں کچھ بھی پوچھیں۔ میں آپ کی زبان میں جواب دوں گا۔',send:'بھیجیں',loading:'آپ کا سبق تیار ہو رہا ہے…',aiOff:'یہاں AI اسباق دستیاب نہیں',aiOffD:'ہر زبان کے جوڑے کے اسباق AI بناتا ہے۔ اس صفحے پر AI سے رابطہ نہیں ہو سکا۔ نیچے دیا گیا نمونہ سبق آزما سکتے ہیں۔',sample:'نمونہ سبق آزمائیں',noWords:'ابھی کوئی لفظ محفوظ نہیں۔ کسی بھی لفظ پر ☆ دبا کر محفوظ کریں۔',noMist:'دہرانے کے لیے کوئی غلطی نہیں۔ شاباش!',needDone:'پہلے کم از کم ایک سبق مکمل کریں۔',badge:'بیج ملا',matchT:'جوڑے ملائیں',fillT:'خالی جگہ پُر کریں',transT:'{T} میں ترجمہ کریں',listenT:'سنیں اور جو سنا وہ لکھیں',speakT:'یہ جملہ بولیں',mcqT:'درست جواب منتخب کریں',micOff:'یہاں مائیک دستیاب نہیں۔ جملہ ٹائپ کر دیں۔',traceGood:'بہت اچھا لکھا!',traceTry:'سرمئی حرف کے بالکل اوپر لکھنے کی کوشش کریں۔',checking:'جانچ ہو رہی ہے…',save:'لفظ محفوظ کریں',passage:'عبارت پڑھیں',showMeaning:'مطلب دیکھیں',back:'واپس',level:'سطح',newQ:'نئے AI سوالات',draft:'یہ سبق AI نے بنایا ہے۔ اس میں غلطی ہو سکتی ہے؛ استاد سے جانچ کروانا بہتر ہے۔',stop:'روکیں',retry:'پھر کوشش کریں',sayIt:'بولیں',finishLesson:'سبق مکمل ہوا',xpGot:'XP ملے',ask:'اپنا سوال لکھیں…',translating:'ایپ آپ کی زبان میں تیار ہو رہی ہے…',levelDone:'امتحان کھولنے کے لیے اس سطح کے تمام اسباق مکمل کریں۔',err:'کچھ غلط ہو گیا۔ براہِ کرم دوبارہ کوشش کریں۔',busy:'ابھی بہت زیادہ درخواستیں ہیں۔ ایک منٹ رک کر دوبارہ کوشش کریں۔',or:'یا ٹائپ کریں',noAudio:'اس آلے پر آواز دستیاب نہیں۔'}};

LLUI.en.L=LL_LEVELS.flatMap(l=>l.lessons);LLUI.hi.L=["वर्णमाला और ध्वनियाँ – भाग 1", "वर्णमाला और ध्वनियाँ – भाग 2", "संख्याएँ 1 से 20", "अभिवादन और अपना परिचय", "परिवार और लोग", "सामान्य शब्द: घर और स्कूल", "रंग, भोजन और रोज़ की चीज़ें", "सरल वाक्य", "वर्तमान काल", "भूतकाल", "भविष्य काल", "आर्टिकल, लिंग और वचन", "पूर्वसर्ग और स्थान", "बातचीत: ख़रीदारी और पैसे", "बातचीत: यात्रा और रास्ता", "छोटे अनुच्छेद पढ़ना", "वाक्य और छोटे नोट लिखना", "धाराप्रवाह बोलना: अपनी राय देना", "मुहावरे और कहावतें", "औपचारिक पत्र और ईमेल", "निबंध लेखन", "नौकरी और कॉलेज इंटरव्यू", "पठन बोध", "वाद-विवाद और चर्चा", "असली दुनिया का पठन: समाचार और सूचनाएँ"];LLUI.gu.L=["મૂળાક્ષરો અને ધ્વનિ – ભાગ 1", "મૂળાક્ષરો અને ધ્વનિ – ભાગ 2", "સંખ્યાઓ 1 થી 20", "અભિવાદન અને પોતાનો પરિચય", "પરિવાર અને લોકો", "સામાન્ય શબ્દો: ઘર અને શાળા", "રંગો, ખોરાક અને રોજની વસ્તુઓ", "સાદાં વાક્યો", "વર્તમાન કાળ", "ભૂતકાળ", "ભવિષ્ય કાળ", "આર્ટિકલ, લિંગ અને વચન", "નામયોગી અને સ્થળ", "વાતચીત: ખરીદી અને પૈસા", "વાતચીત: પ્રવાસ અને રસ્તો", "નાના ફકરા વાંચવા", "વાક્યો અને નાની નોંધ લખવી", "અસ્ખલિત બોલવું: પોતાનો મત આપવો", "રૂઢિપ્રયોગો અને કહેવતો", "ઔપચારિક પત્ર અને ઇમેઇલ", "નિબંધ લેખન", "નોકરી અને કૉલેજ ઇન્ટરવ્યૂ", "વાંચન સમજ", "ચર્ચા અને વાદવિવાદ", "વાસ્તવિક વાંચન: સમાચાર અને સૂચનાઓ"];LLUI.ur.L=["حروفِ تہجی اور آوازیں – حصہ 1", "حروفِ تہجی اور آوازیں – حصہ 2", "گنتی 1 سے 20", "سلام و آداب اور اپنا تعارف", "خاندان اور لوگ", "عام الفاظ: گھر اور اسکول", "رنگ، کھانا اور روزمرہ چیزیں", "آسان جملے", "زمانۂ حال", "زمانۂ ماضی", "زمانۂ مستقبل", "آرٹیکل، جنس اور تعداد", "حروفِ جار اور جگہیں", "گفتگو: خریداری اور پیسے", "گفتگو: سفر اور راستہ", "مختصر عبارتیں پڑھنا", "جملے اور مختصر نوٹ لکھنا", "روانی سے بولنا: اپنی رائے دینا", "محاورے اور کہاوتیں", "رسمی خطوط اور ای میل", "مضمون نویسی", "ملازمت اور کالج انٹرویو", "فہمِ عبارت", "مباحثہ اور گفتگو", "حقیقی مطالعہ: خبریں اور اعلانات"];
function llTitle(lv,i){const s=llS();const d=(s&&s.def)||'en';const pk=LLUI[d]||store.get('llui_'+d,null)||LLUI.en;const n=LL_LEVELS.slice(0,lv).reduce((a,l)=>a+l.lessons.length,0)+i;return (pk.L&&pk.L[n])||LL_LEVELS[lv].lessons[i]}
/* ---------- state (saved per user) ---------- */
const LL={v:'home'};const LLC={};
function llUid(){const u=db.user();return u?(u.email||u.phone||u.name||'user'):'guest'}
function llS(){const k='ll_'+llUid();let s=store.get(k,null);if(!s){s=store.get('ll_guest',null)||{def:null,tgt:null,p:{},xp:0,st:{n:0,last:''},words:[],mis:[]};s=JSON.parse(JSON.stringify(s))}return s}
function llSave(s){store.set('ll_'+llUid(),s)}
const llKey=s=>s.def+'>'+s.tgt;
function llP(s){return s.p[llKey(s)]||(s.p[llKey(s)]={done:{},pass:{}})}
function lt(k){const s=llS();const d=(s&&s.def)||'en';const pk=LLUI[d]||store.get('llui_'+d,null)||LLUI.en;const T2=s&&s.tgt?LLL(s.tgt)[2]:'';return String(pk[k]||LLUI.en[k]||k).replace('{T}',T2)}
const ffam=c=>{const f=LLL(c)[6];return f?`font-family:'${f}',var(--b)`:''};
function TG(txt,c){const L=LLL(c||llS().tgt);return `<span class="tg" lang="${L[0]}" dir="${L[5]?'rtl':'ltr'}" style="${ffam(L[0])}">${esc(txt)}</span>`}
function DF(txt){return `<span dir="auto">${esc(txt)}</span>`}
const _llFonts=new Set();function llFont(c){const f=LLL(c)[6];if(!f||_llFonts.has(f))return;_llFonts.add(f);const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f.replace(/ /g,'+')+':wght@400;700&display=swap';document.head.appendChild(l)}
function llToday(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function llActive(s){const t=llToday();if(s.st.last===t)return;const y=new Date();y.setDate(y.getDate()-1);s.st.n=s.st.last===llToday(y)?s.st.n+1:1;s.st.last=t}

/* ---------- platform capabilities: AI, speech, mic ---------- */
function llInitCaps(){if(LLC.started)return;LLC.started=true;const c=window.claude;if(!c||!c.use){LLC.ready=true;return}
 Promise.all(['sample','tts','dictation'].map(n=>c.use(n).catch(()=>null))).then(([a,t,d])=>{LLC.sample=a;LLC.tts=t;LLC.dict=d;LLC.ready=true;
  if(d){try{d.onFinal(({text})=>{if(LLC.mic)LLC.mic.got+=(LLC.mic.got?' ':'')+text});d.onPartial(({text})=>{const e=document.getElementById('llLive');if(e)e.textContent=text});
   d.onState(({state})=>{if(state==='idle'&&LLC.mic){const m=LLC.mic;LLC.mic=null;m.cb(m.got)}})}catch(e){}}
  if(view==='langhub')render()})}
const llAIok=()=>!!(LLC.sample||store.get('aiEndpoint',''));
async function llAsk(prompt,opts){if(LLC.sample){const r=await LLC.sample(prompt,Object.assign({modelTier:'default'},opts||{}));return r.text}
 const ep=store.get('aiEndpoint','');if(ep){const r=await fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})});const j=await r.json();return j.text||''}
 throw {code:'not_configured'}}
function llJSON(t){const a=t.indexOf('{'),b=t.lastIndexOf('}');return JSON.parse(t.slice(a,b+1))}
function llErr(e){return e&&e.code==='rate_limited'?lt('busy'):lt('err')}
function llSay(text,c){const L=LLL(c||llS().tgt);const loc=L[7]||L[4],code=loc.split('-')[0];const ss=window.speechSynthesis;
 let vs=[];try{vs=ss?ss.getVoices():[]}catch(e){}const v=vs.find(v=>v.lang.replace('_','-').toLowerCase().startsWith(code));
 const viaSS=voice=>{try{ss.cancel();const u=new SpeechSynthesisUtterance(text);if(voice)u.voice=voice;u.lang=voice?voice.lang:loc;u.rate=.85;ss.speak(u)}catch(e){alert(lt('noAudio'))}};
 if(ss&&v)return viaSS(v);if(LLC.tts){LLC.tts.speak(text,{language:loc,rate:.85}).catch(()=>{ss?viaSS(null):alert(lt('noAudio'))});return}if(ss)return viaSS(null);alert(lt('noAudio'))}
/* mic: platform dictation first, then browser speech recognition */
function llMic(btn,cb){const c=llS().tgt,loc=LLL(c)[4];
 if(LLC.mic){if(LLC.dict)LLC.dict.stop().catch(()=>{});else if(LLC.rec)try{LLC.rec.stop()}catch(e){}return}
 const setBtn=on=>{btn.classList.toggle('rec',on);btn.innerHTML=on?'⏹ '+esc(lt('stop')):'🎤 '+esc(lt('sayIt'))};
 if(LLC.dict){LLC.mic={got:'',cb:t=>{setBtn(false);cb(t)}};setBtn(true);LLC.dict.start().catch(()=>{LLC.mic=null;setBtn(false);alert(lt('micOff'))});return}
 const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){alert(lt('micOff'));return}
 try{const r=new R();LLC.rec=r;r.lang=loc;r.interimResults=true;let got='';LLC.mic={got:'',cb};setBtn(true);
  r.onresult=e=>{got=[...e.results].map(x=>x[0].transcript).join(' ');const l=document.getElementById('llLive');if(l)l.textContent=got};
  r.onerror=()=>{alert(lt('micOff'))};r.onend=()=>{LLC.mic=null;LLC.rec=null;setBtn(false);if(got)cb(got)};r.start()}catch(e){LLC.mic=null;alert(lt('micOff'))}}
const llHasMic=()=>!!(LLC.dict||window.SpeechRecognition||window.webkitSpeechRecognition);

/* ---------- text comparison ---------- */
const llNorm=s=>String(s||'').toLowerCase().normalize('NFC').replace(/[\s.,!?;:'"“”‘’()\-–—।॥،؟。、！？「」・]+/g,' ').trim();
function llSim(a,b){a=llNorm(a);b=llNorm(b);if(!a&&!b)return 1;if(!a||!b)return 0;const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return 1-p[n]/Math.max(m,n)}

/* ---------- lesson generation ---------- */
const llCK=(s,lv,i)=>'llc_'+llKey(s)+'|'+lv+'|'+i;
function llPrompt(s,lv,i){const D=LLL(s.def),T2=LLL(s.tgt),L=LL_LEVELS[lv];
 return `You are an expert language teacher writing one lesson for a school-age learner on the Saurabh Eduverse platform.
Learner's DEFAULT language: ${D[2]} (${D[1]}). Language being learned (TARGET): ${T2[2]} (${T2[1]}).
Level: ${L.id} – ${L.cefr}. Lesson ${i+1} of ${L.lessons.length}: "${L.lessons[i]}". Adapt the topic to how ${T2[2]} actually works (if the grammar point does not exist in ${T2[2]}, teach the closest real equivalent).
STRICT LANGUAGE RULES:
- Every explanation, instruction, meaning, hint, question stem and feedback MUST be in ${D[2]}, written in ${D[2]}'s own script${D[5]?' (right-to-left)':''}.
- Only the words, phrases and sentences being learned are in ${T2[2]}, in ${T2[2]}'s normal script.
- "p" is the pronunciation of the ${T2[2]} item written in ${D[2]} script (example for Hindi speakers learning English: "Apple" → "ऐ-पल").
- Content must be accurate, natural and suitable for children. Do not invent facts.
Return ONLY valid JSON, no markdown, in exactly this shape:
{"intro":"2-3 sentences in ${D[2]} saying what this lesson teaches",
"letters":[${lv===0&&i<2?`"10 to 14 single letters/characters (or syllables) of the ${T2[2]} writing system for tracing, part ${i+1}"`:''}],
"items":[{"t":"${T2[2]} word or phrase","p":"pronunciation in ${D[2]} script","m":"meaning in ${D[2]}","note":"very short tip in ${D[2]} or empty"}],
"reading":{"text":"a short level-appropriate passage in ${T2[2]} using this lesson's items (${lv===0?'2-4 short sentences':lv===1?'4-6 sentences':'6-9 sentences'})","meaning":"its translation in ${D[2]}"},
"write":[{"q":"writing task instruction in ${D[2]}","a":"one model answer in ${T2[2]}"}],
"speak":["${T2[2]} sentence to say aloud"],
"practice":[
{"type":"mcq","q":"question in ${D[2]} (may quote ${T2[2]})","o":["4 options"],"a":0,"ex":"why, in ${D[2]}"},
{"type":"fill","q":"${T2[2]} sentence with ___ for one missing word","a":"the missing word","ex":"in ${D[2]}"},
{"type":"translate","q":"short sentence in ${D[2]}","a":"its ${T2[2]} translation","ex":"in ${D[2]}"},
{"type":"match","pairs":[["${T2[2]}","meaning in ${D[2]}"]]},
{"type":"listen","a":"short ${T2[2]} sentence","ex":"its meaning in ${D[2]}"},
{"type":"speak","a":"short ${T2[2]} sentence","ex":"its meaning in ${D[2]}"}]}
Counts: items 8-12; write 3 (${lv===2?'include one short letter/email/essay-style task':'short sentences'}); speak 3; practice exactly 10 = 3 mcq, 2 fill, 2 translate, 1 match (4 pairs), 1 listen, 1 speak. Vary the position of the correct mcq option.`}
function llClean(L){const ok=q=>q&&q.type&&(q.type==='match'?Array.isArray(q.pairs)&&q.pairs.length>=2:q.a!==undefined&&q.a!=='');
 L.items=(L.items||[]).filter(x=>x&&x.t);L.letters=(L.letters||[]).filter(Boolean).slice(0,14);L.write=(L.write||[]).filter(x=>x&&x.q);L.speak=(L.speak||[]).filter(Boolean);
 L.practice=(L.practice||[]).filter(ok).map(q=>{if(q.type==='mcq'){q.o=(q.o||[]).map(String);if(typeof q.a==='string'){const k=q.o.indexOf(q.a);q.a=k<0?0:k}}return q});return L}
async function llGen(s,lv,i){const k=llCK(s,lv,i);if(store.get(k,null))return;LL.loading=k;LL.lerr='';render();
 try{const t=await llAsk(llPrompt(s,lv,i),{modelTier:'default'});const L=llClean(llJSON(t));if(!L.items.length||!L.practice.length)throw {code:'bad'};L.ai=1;store.set(k,L)}
 catch(e){LL.lerr=llErr(e)}LL.loading=null;if(view==='langhub')render()}
async function llUIpack(d){if(LLUI[d]||store.get('llui_'+d,null)||!llAIok())return;LL.trans=true;render();
 try{const D=LLL(d);const t=await llAsk(`Translate the VALUES of this JSON object of app interface text into ${D[2]} (${D[1]}), written in ${D[2]}'s own script. Keep the keys, emoji, "{T}" placeholders and "XP" unchanged. Use simple, friendly words suitable for students. Return ONLY the JSON.\n`+JSON.stringify(LLUI.en),{modelTier:'quick'});
  const j=llJSON(t);if(j&&j.step1)store.set('llui_'+d,j)}catch(e){}LL.trans=false;render()}

/* ---------- built-in sample lessons (no AI needed) ---------- */
function llSample(d){const H={hi:{intro:'इस नमूना पाठ में आप अंग्रेज़ी में नमस्ते करना, अपना परिचय देना और धन्यवाद कहना सीखेंगे।',m:['नमस्ते','सुप्रभात','शुभ रात्रि','धन्यवाद','कृपया','माफ़ कीजिए','मेरा नाम रिया है।','आप कैसे हैं?','मैं ठीक हूँ।','आपसे मिलकर अच्छा लगा।'],p:['हेलो','गुड मॉर्निंग','गुड नाइट','थैंक यू','प्लीज़','सॉरी','माय नेम इज़ रिया','हाउ आर यू?','आई ऍम फ़ाइन','नाइस टू मीट यू'],
 rm:'नमस्ते! मेरा नाम अमन है। मैं दस साल का हूँ। मैं आणंद में रहता हूँ। आपसे मिलकर अच्छा लगा।',w:'अंग्रेज़ी में लिखिए:',q1:'सुबह किसी से मिलने पर अंग्रेज़ी में क्या कहेंगे?',e1:'"Good morning" का मतलब है सुप्रभात — सुबह मिलने पर कहते हैं।',q2:'"Thank you" का मतलब क्या है?',o2:['धन्यवाद','माफ़ कीजिए','कृपया','नमस्ते'],e2:'"Thank you" = धन्यवाद। किसी की मदद मिलने पर कहते हैं।',q3:'"How are you?" का सही उत्तर कौन-सा है?',e3:'"I am fine." का मतलब है "मैं ठीक हूँ।"',ef:'"My name is …" से अपना नाम बताते हैं।',ef2:'"Nice to meet you" — पहली बार मिलने पर कहते हैं।',tq:'आप कैसे हैं?',tq2:'धन्यवाद',et:'"आप कैसे हैं?" = "How are you?"',et2:'"धन्यवाद" = "Thank you"',el:'मतलब: मैं ठीक हूँ।',es:'मतलब: आपसे मिलकर अच्छा लगा।'},
 gu:{intro:'આ નમૂના પાઠમાં તમે અંગ્રેજીમાં નમસ્તે કરવું, પોતાનો પરિચય આપવો અને આભાર કહેવું શીખશો.',m:['નમસ્તે','સુપ્રભાત','શુભ રાત્રિ','આભાર','કૃપા કરીને','માફ કરશો','મારું નામ રિયા છે.','તમે કેમ છો?','હું મજામાં છું.','તમને મળીને આનંદ થયો.'],p:['હેલો','ગુડ મોર્નિંગ','ગુડ નાઇટ','થેન્ક યૂ','પ્લીઝ','સૉરી','માય નેમ ઇઝ રિયા','હાઉ આર યૂ?','આઈ ઍમ ફાઇન','નાઇસ ટુ મીટ યૂ'],
 rm:'નમસ્તે! મારું નામ અમન છે. હું દસ વર્ષનો છું. હું આણંદમાં રહું છું. તમને મળીને આનંદ થયો.',w:'અંગ્રેજીમાં લખો:',q1:'સવારે કોઈને મળો ત્યારે અંગ્રેજીમાં શું કહેશો?',e1:'"Good morning" એટલે સુપ્રભાત — સવારે મળીએ ત્યારે બોલાય.',q2:'"Thank you"નો અર્થ શું છે?',o2:['આભાર','માફ કરશો','કૃપા કરીને','નમસ્તે'],e2:'"Thank you" = આભાર. કોઈ મદદ કરે ત્યારે બોલાય.',q3:'"How are you?"નો સાચો જવાબ કયો છે?',e3:'"I am fine." એટલે "હું મજામાં છું."',ef:'"My name is …" વડે પોતાનું નામ કહેવાય.',ef2:'"Nice to meet you" — પહેલી વાર મળીએ ત્યારે બોલાય.',tq:'તમે કેમ છો?',tq2:'આભાર',et:'"તમે કેમ છો?" = "How are you?"',et2:'"આભાર" = "Thank you"',el:'અર્થ: હું મજામાં છું.',es:'અર્થ: તમને મળીને આનંદ થયો.'}}[d==='gu'?'gu':'hi'];
 const E=['Hello','Good morning','Good night','Thank you','Please','Sorry','My name is Riya.','How are you?','I am fine.','Nice to meet you.'];
 return {sample:1,def:d==='gu'?'gu':'hi',intro:H.intro,letters:[],items:E.map((t,i)=>({t,p:H.p[i],m:H.m[i],note:''})),reading:{text:'Hello! My name is Aman. I am ten years old. I live in Anand. Nice to meet you.',meaning:H.rm},
  write:[{q:H.w+' "'+H.m[3]+'"',a:'Thank you'},{q:H.w+' "'+H.m[6]+'"',a:'My name is Riya.'},{q:H.w+' "'+H.m[8]+'"',a:'I am fine.'}],speak:['Good morning','How are you?','Nice to meet you.'],
  practice:[{type:'mcq',q:H.q1,o:['Good night','Good morning','Sorry','Please'],a:1,ex:H.e1},{type:'mcq',q:H.q2,o:H.o2,a:0,ex:H.e2},{type:'mcq',q:H.q3,o:['Thank you','Good night','I am fine.','Please'],a:2,ex:H.e3},
  {type:'fill',q:'My ___ is Riya.',a:'name',ex:H.ef},{type:'fill',q:'Nice to ___ you.',a:'meet',ex:H.ef2},{type:'translate',q:H.tq,a:'How are you?',ex:H.et},{type:'translate',q:H.tq2,a:'Thank you',ex:H.et2},
  {type:'match',pairs:[['Hello',H.m[0]],['Sorry',H.m[5]],['Please',H.m[4]],['Good night',H.m[2]]]},{type:'listen',a:'I am fine.',ex:H.el},{type:'speak',a:'Nice to meet you.',ex:H.es}]}}

/* ---------- actions ---------- */
function llPick(step,c){const s=llS();llFont(c);if(step===1){s.def=c;if(s.tgt===c)s.tgt=null;llSave(s);LL.v=s.tgt?'home':'setup2';llUIpack(c)}else{s.tgt=c;llSave(s);LL.v='home'}render();scrollTo(0,0)}
function llGo(v,extra){Object.assign(LL,{v},extra||{});render();scrollTo(0,0)}
function llOpen(lv,i){const s=llS();LL.cur={lv,i};LL.w={};LL.sp={};LL.trIdx=0;LL.v='lesson';LL.lerr='';if(!llGetL(s,lv,i)&&llAIok())llGen(s,lv,i);render();scrollTo(0,0)}
function llOpenSample(){LL.cur={sample:1};LL.w={};LL.sp={};LL.trIdx=0;LL.v='lesson';render();scrollTo(0,0)}
function llLesson(){const s=llS();if(!LL.cur)return null;return LL.cur.sample?llSample(s.def):llGetL(s,LL.cur.lv,LL.cur.i)}
function llStar(t,m,p){const s=llS();const k=llKey(s);const i=s.words.findIndex(w=>w.t===t&&w.k===k);if(i>=0)s.words.splice(i,1);else s.words.unshift({t,m,p,k});llSave(s);render()}
const llStarred=(t)=>{const s=llS();return s.words.some(w=>w.t===t&&w.k===llKey(s))};
const llShuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function llRun(mode,qs,meta){if(!qs.length){alert(lt('needDone'));return}LL.run=Object.assign({mode,qs,i:0,right:0,res:null,xp:0},meta||{});LL.m=null;LL.v='run';render();scrollTo(0,0)}
function llPractice(){const L=llLesson();if(L)llRun('lesson',llShuf(L.practice),{cur:LL.cur})}
function llPool(s,lvOnly){const P=llP(s),out=[];LL_LEVELS.forEach((L,lv)=>{if(lvOnly!==undefined&&lv!==lvOnly)return;L.lessons.forEach((_,i)=>{if(P.done[lv+'-'+i]!==undefined){const c=llGetL(s,lv,i);if(c)out.push(...c.practice)}})});return out}
function llTest(lv){const s=llS();llRun('test',llShuf(llPool(s,lv)).slice(0,15),{lv})}
function llAnytime(){const s=llS();llRun('any',llShuf(llPool(s)))}
function llMistakes(){const s=llS();llRun('mis',s.mis.filter(m=>m.k===llKey(s)).map(m=>m.q))}
async function llMoreAI(){const s=llS();const words=[];llPool(s);const P=llP(s);Object.keys(P.done).forEach(k=>{const[lv,i]=k.split('-');const c=llGetL(s,+lv,+i);if(c)words.push(...c.items.map(x=>x.t))});
 if(!words.length){alert(lt('needDone'));return}const D=LLL(s.def),T2=LLL(s.tgt);LL.moreBusy=true;render();
 try{const t=await llAsk(`Create 10 new practice questions for a learner whose default language is ${D[2]} and who is learning ${T2[2]}. Use only these already-learned ${T2[2]} words/phrases: ${llShuf(words).slice(0,40).join(' | ')}.
All question stems, meanings and explanations in ${D[2]} script; learned content in ${T2[2]}. Return ONLY JSON {"practice":[...]} with exactly 3 mcq {"type","q","o":[4],"a":index,"ex"}, 2 fill {"type","q":"${T2[2]} sentence with ___","a","ex"}, 2 translate {"type","q":"${D[2]} sentence","a":"${T2[2]}","ex"}, 1 match {"type","pairs":[[t,meaning]x4]}, 1 listen {"type","a","ex"}, 1 speak {"type","a","ex"}.`,{cache:false});
  const L=llClean({practice:llJSON(t).practice});LL.moreBusy=false;llRun('any',llShuf(L.practice))}catch(e){LL.moreBusy=false;alert(llErr(e));render()}}
function llMark(ok,q){const s=llS();const k=llKey(s);llActive(s);const id=JSON.stringify(q);const ix=s.mis.findIndex(m=>m.k===k&&m.id===id);
 if(ok){s.xp+=10;LL.run.xp+=10;LL.run.right++;if(ix>=0&&LL.run.mode==='mis')s.mis.splice(ix,1)}else if(ix<0){s.mis.unshift({k,id,q});s.mis=s.mis.slice(0,200)}llSave(s)}
async function llAns(v){const R=LL.run;if(!R||R.res)return;const q=R.qs[R.i];let ok=false;
 if(q.type==='mcq')ok=v===q.a;else if(q.type==='fill')ok=llSim(v,q.a)>=.9;else if(q.type==='listen')ok=llSim(v,q.a)>=.8;else if(q.type==='speak')ok=llSim(v,q.a)>=.6;
 else if(q.type==='translate'){ok=llSim(v,q.a)>=.85;if(!ok&&String(v).trim()&&llAIok()){R.res={checking:1,said:v};render();try{const j=await llCheck(v,q.a,q.q);ok=!!j.ok;R.res={ok,said:v,fb:j.feedback||'',fix:j.corrected||''}}catch(e){R.res={ok:false,said:v}}llMark(ok,q);render();return}}
 R.res={ok,said:v};llMark(ok,q);render()}
async function llCheck(ans,model,task){const s=llS(),D=LLL(s.def),T2=LLL(s.tgt);
 const t=await llAsk(`A learner whose default language is ${D[2]} is learning ${T2[2]}. Task: "${task}". Model answer: "${model}". Learner wrote: "${ans}".
Decide if the learner's ${T2[2]} is correct and natural enough (accept valid alternatives and small punctuation/capitalisation differences). Return ONLY JSON {"ok":true|false,"corrected":"best corrected ${T2[2]} version","feedback":"1-2 short, kind sentences in ${D[2]} script explaining any mistake"}.`,{modelTier:'quick',cache:false});return llJSON(t)}
function llNext(){const R=LL.run;R.i++;R.res=null;LL.m=null;if(R.i>=R.qs.length){if(R.mode==='any'){const s=llS();const more=llShuf(llPool(s));if(!more.length)return llFinish();R.qs=R.qs.concat(more)}else return llFinish()}render();scrollTo(0,0)}
function llFinish(){const R=LL.run,s=llS(),P=llP(s);const n=R.mode==='any'?R.i+(R.res?1:0):R.qs.length;const pct=Math.round(100*R.right/Math.max(1,n));R.pct=pct;R.n=n;
 if(R.mode==='lesson'&&R.cur&&!R.cur.sample){const k=R.cur.lv+'-'+R.cur.i;const first=P.done[k]===undefined;P.done[k]=Math.max(P.done[k]||0,pct);if(first){s.xp+=50;R.xp+=50}}
 if(R.mode==='test'){const was=P.pass[LL_LEVELS[R.lv].id];if(pct>=70){P.pass[LL_LEVELS[R.lv].id]=Math.max(was||0,pct);if(!was){s.xp+=200;R.xp+=200}}}
 llSave(s);LL.v='result';render();scrollTo(0,0)}
function llWrite(i){const L=llLesson();const w=L.write[i];const v=(document.getElementById('llw'+i)||{}).value||'';if(!v.trim())return;
 if(llSim(v,w.a)>=.92){LL.w[i]={ok:1,said:v};render();return}
 if(llAIok()){LL.w[i]={checking:1,said:v};render();llCheck(v,w.a,w.q).then(j=>{LL.w[i]={ok:j.ok,said:v,fb:j.feedback,fix:j.corrected};render()}).catch(()=>{LL.w[i]={ok:0,said:v};render()})}else{LL.w[i]={ok:0,said:v};render()}}
function llSpeakItem(i){const L=llLesson();llMic(document.getElementById('llsb'+i),t=>{LL.sp[i]={said:t,sim:llSim(t,L.speak[i])};render()})}
/* match pairs */
function llMatch(side,ix){const q=LL.run.qs[LL.run.i];const M=LL.m;if(side==='L'){M.sel=ix;render();return}if(M.sel===null)return;
 if(M.R[ix]===M.sel){M.done.push(M.sel);M.sel=null;if(M.done.length===q.pairs.length){LL.run.res={ok:M.bad===0};llMark(M.bad===0,q)}}else{M.bad++;M.flash=ix;setTimeout(()=>{if(LL.m===M){M.flash=null;render()}},500)}render()}

/* tracing canvas */
function llTraceInit(){const cv=document.getElementById('llTrace');if(!cv||cv._ok)return;cv._ok=1;const L=llLesson();const ch=L.letters[LL.trIdx]||'';const ctx=cv.getContext('2d');const W=cv.width,H=cv.height;
 const font=(LLL(llS().tgt)[6]?`'${LLL(llS().tgt)[6]}',`:'')+'Nunito,sans-serif';const big=Math.round(H*.72)+'px '+font;
 const guide=()=>{ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(120,140,180,.22)';ctx.font=big;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ch,W/2,H/2+6)};guide();
 const ink=document.createElement('canvas');ink.width=W;ink.height=H;const ic=ink.getContext('2d');ic.lineCap=ic.lineJoin='round';ic.lineWidth=W/14;ic.strokeStyle='#000';
 let down=false,last=null;const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
 const draw=(a,b)=>{[ctx,ic].forEach(c=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineCap='round';c.lineWidth=W/14;c.strokeStyle=c===ctx?'#2F8FE8':'#000';c.stroke()})};
 cv.onpointerdown=e=>{down=true;last=pt(e);cv.setPointerCapture(e.pointerId);draw(last,last)};cv.onpointermove=e=>{if(!down)return;const p=pt(e);draw(last,p);last=p};cv.onpointerup=cv.onpointercancel=()=>{down=false};
 cv._clear=()=>{ic.clearRect(0,0,W,H);guide();const f=document.getElementById('llTrFb');if(f)f.textContent=''};
 cv._check=()=>{const m=document.createElement('canvas');m.width=W;m.height=H;const mc=m.getContext('2d');mc.font=big;mc.textAlign='center';mc.textBaseline='middle';mc.fillText(ch,W/2,H/2+6);
  const a=mc.getImageData(0,0,W,H).data,b=ic.getImageData(0,0,W,H).data;let lp=0,cov=0,ip=0,on=0;for(let k=3;k<a.length;k+=16){const L1=a[k]>40,I=b[k]>40;if(L1)lp++;if(I)ip++;if(L1&&I)cov++;if(I&&L1)on++}
  const good=lp&&ip&&cov/lp>.45&&on/ip>.45;const f=document.getElementById('llTrFb');f.className='llfb '+(good?'ok':'bad');f.textContent=good?'✅ '+lt('traceGood'):'✏️ '+lt('traceTry');if(good){const s=llS();s.xp+=2;llActive(s);llSave(s)}}}
function llTr(k){LL.trIdx=k;render()}

/* ---------- views ---------- */
const LLV={};
function llLangBtn(step,L,s){const dis=step===2&&L[0]===s.def;const on=(step===1?s.def:s.tgt)===L[0];llFont(L[0]);
 return `<button class="llang${on?' on':''}" ${dis?'disabled':''} onclick="llPick(${step},'${L[0]}')" lang="${L[0]}"><b dir="${L[5]?'rtl':'ltr'}" style="${ffam(L[0])}">${L[1]}</b><small>${L[2]}</small></button>`}
function llSetup(step){const s=llS();const g=grp=>LL_LANGS.filter(L=>L[3]===grp).map(L=>llLangBtn(step,L,s)).join('');
 const head=step===1?`<h2>🌐 ${esc(LLUI.en.step1)}</h2><p class="dim" style="${ffam('hi')}">अपनी डिफ़ॉल्ट भाषा चुनें · ${esc(LLUI.en.step1s)}</p>`:`<h2>🎯 ${esc(lt('step2'))}</h2>`;
 return `<div class="llhero card"><div class="llsteps"><span class="${step===1?'on':'ok'}">1</span><i></i><span class="${step===2?'on':''}">2</span></div>${head}
 ${LL.trans?`<p class="llnote">⏳ ${esc(lt('translating'))}</p>`:''}</div>
 <h3 class="llgh">🇮🇳 ${esc(step===1?LLUI.en.indian:lt('indian'))}</h3><div class="llgrid">${g('in')}</div>
 <h3 class="llgh">🌍 ${esc(step===1?LLUI.en.foreign:lt('foreign'))}</h3><div class="llgrid">${g('f')}</div>
 ${step===2||s.tgt?`<div style="margin-top:16px"><button class="btn ghost" onclick="llGo('${step===2?'setup1':'home'}')">← ${esc(lt('back'))}</button></div>`:''}`}
function llTop(s){const D=LLL(s.def),T2=LLL(s.tgt);llFont(s.def);llFont(s.tgt);const mis=s.mis.filter(m=>m.k===llKey(s)).length,ws=s.words.filter(w=>w.k===llKey(s)).length;
 return `<div class="llhero card"><div class="llpair"><button class="llpl" onclick="llGo('setup1')" title="${esc(lt('change'))}"><b style="${ffam(D[0])}">${D[1]}</b><small>${D[2]}</small></button><span class="llarrow">➜</span>
 <button class="llpl t" onclick="llGo('setup2')" title="${esc(lt('change'))}"><b style="${ffam(T2[0])}">${T2[1]}</b><small>${T2[2]}</small></button></div>
 <div class="llstats"><span>🔥 <b>${s.st.n}</b> ${esc(lt('streak'))}</span><span>⭐ <b>${s.xp}</b> ${esc(lt('xp'))}</span><span>📌 <b>${ws}</b></span><span>❗ <b>${mis}</b></span></div></div>`}
const llTeacher=()=>{try{const u=store.get('user',null);return !!(u&&u.admin)||(typeof LLB_PREVIEW!=='undefined'&&LLB_PREVIEW)}catch(e){return false}};
LLV.home=s=>{const P=llP(s);let unlocked=true;const T=llTeacher();
 const lv=LL_LEVELS.map((L,li)=>{const open=unlocked||T;const n=L.lessons.length;const d=L.lessons.filter((_,i)=>P.done[li+'-'+i]!==undefined).length;const passed=P.pass[L.id];unlocked=open&&!!passed;let prevDone=true;
  const ls=L.lessons.map((t,i)=>{const sc=P.done[li+'-'+i];const can=open&&(prevDone||T);prevDone=sc!==undefined;
   return `<button class="lles${sc!==undefined?' d':''}" ${can?`onclick="llOpen(${li},${i})"`:'disabled'}><span class="n">${sc!==undefined?'✓':can?i+1:'🔒'}</span><span class="lt">${esc(lt('lesson'))} ${i+1}<small>${esc(llTitle(li,i))}</small></span>${sc!==undefined?`<em>${sc}%</em>`:''}</button>`}).join('');
  return `<div class="card lllv${open?'':' lk'}" style="--c:${L.c}"><div class="llvh"><span class="llvi">${L.icon}</span><div><h3>${esc(lt(L.id))} ${passed?`<span class="llbadge" title="${esc(lt('badge'))}">🏅 ${passed}%</span>`:''}</h3><small>${d}/${n} ${esc(lt('lessons'))}${open?'':' · 🔒 '+esc(lt('locked'))}</small></div></div>
  <div class="llbar"><i style="width:${Math.round(100*d/n)}%"></i></div><div class="llls">${ls}</div>
  <button class="btn ${d===n&&open?'p':'ghost'} llwide" ${d===n&&open?`onclick="llTest(${li})"`:'disabled'}>🏆 ${esc(lt('levelTest'))}</button><p class="llnote">${esc(d===n?lt('pass70'):lt('levelDone'))}</p></div>`}).join('');
 const ai=(T?`<p class="llnote llok">👩‍🏫 Teacher mode: all levels and lessons are open for checking.</p>`:'')+llHomeNote(s);
 return llTop(s)+`<div class="llacts"><button class="llact" onclick="llAnytime()">♾️<b>${esc(lt('anytime'))}</b></button><button class="llact" onclick="llGo('tutor')">💬<b>${esc(lt('tutor'))}</b></button><button class="llact" onclick="llGo('words')">📌<b>${esc(lt('saved'))}</b></button><button class="llact" onclick="llMistakes()">🔁<b>${esc(lt('review'))}</b></button></div>`+ai+`<div class="lllvls">${lv}</div>`};
LLV.lesson=s=>{const L=llLesson();const C=LL.cur;const title=C.sample?lt('sample'):`${lt(LL_LEVELS[C.lv].id)} · ${lt('lesson')} ${C.i+1}`;const sub=C.sample?'':llTitle(C.lv,C.i);
 const back=`<button class="btn ghost sm" onclick="llGo('home')">← ${esc(lt('back'))}</button>`;
 if(!L){if(LL.loading)return `${back}<div class="card llload"><div class="llspin"></div><h3>${esc(lt('loading'))}</h3><p class="dim">${esc(sub)}</p></div>`;
  return `${back}<div class="card llwarn"><h3>⚠️ ${esc(LL.lerr||lt('aiOff'))}</h3>${llAIok()?`<button class="btn p" onclick="llOpen(${C.lv},${C.i})">${esc(lt('retry'))}</button>`:`<p>${esc(lt('aiOffD'))}</p>`}</div>`}
 const items=L.items.map((x,i)=>`<div class="llitem"><div class="llit">${TG(x.t)}<div class="llib"><button class="llic" onclick="llSay(${esc(JSON.stringify(x.t))})" aria-label="${esc(lt('play'))}">🔊</button><button class="llic${llStarred(x.t)?' on':''}" onclick="llStar(${esc(JSON.stringify(x.t))},${esc(JSON.stringify(x.m||''))},${esc(JSON.stringify(x.p||''))})" aria-label="${esc(lt('save'))}">${llStarred(x.t)?'★':'☆'}</button></div></div>
  ${x.p?`<div class="llpr">🗣️ ${esc(lt('pron'))}: <b>${DF(x.p)}</b></div>`:''}<div class="llm">${esc(lt('meaning'))}: <b>${DF(x.m)}</b></div>${x.note?`<div class="llnote">💡 ${DF(x.note)}</div>`:''}</div>`).join('');
 const tr=L.letters.length?`<div class="card llsec" id="llT"><h3>✍️ ${esc(lt('trace'))}</h3><div class="chips">${L.letters.map((c,k)=>`<button class="chip${k===LL.trIdx?' on':''}" style="${ffam(s.tgt)}" onclick="llTr(${k})">${esc(c)}</button>`).join('')}</div>
  <div class="lltrw"><canvas id="llTrace" width="300" height="300" aria-label="${esc(lt('trace'))}"></canvas><div class="row"><button class="btn ghost sm" onclick="llSay(${esc(JSON.stringify(L.letters[LL.trIdx]||''))})">🔊 ${esc(lt('play'))}</button><button class="btn ghost sm" onclick="document.getElementById('llTrace')._clear()">🧽 ${esc(lt('clear'))}</button><button class="btn p sm" onclick="document.getElementById('llTrace')._check()">✔ ${esc(lt('check'))}</button></div><p id="llTrFb" class="llfb"></p></div></div>`:'';
 const wr=L.write.map((w,i)=>{const r=LL.w[i];return `<div class="llwq"><p>${i+1}. ${DF(w.q)}</p><div class="llrow"><input id="llw${i}" class="llin" lang="${s.tgt}" dir="auto" style="${ffam(s.tgt)}" placeholder="${esc(lt('typeAns'))}" value="${esc(r?r.said:'')}" onkeydown="if(event.key==='Enter')llWrite(${i})"><button class="btn p sm" onclick="llWrite(${i})">${esc(lt('check'))}</button></div>
  ${r?r.checking?`<p class="llfb">⏳ ${esc(lt('checking'))}</p>`:`<div class="llfb ${r.ok?'ok':'bad'}">${r.ok?'✅ '+esc(lt('correct')):'❌ '+esc(lt('wrong'))+' '+esc(lt('answer'))+': '+TG(r.fix||w.a)}${r.fb?`<div>${DF(r.fb)}</div>`:''}</div>`:''}</div>`}).join('');
 const sp=L.speak.map((t,i)=>{const r=LL.sp[i];return `<div class="llwq"><p>${TG(t)}</p><div class="row"><button class="btn ghost sm" onclick="llSay(${esc(JSON.stringify(t))})">🔊 ${esc(lt('play'))}</button>${llHasMic()?`<button class="btn sm llmic" id="llsb${i}" onclick="llSpeakItem(${i})">🎤 ${esc(lt('sayIt'))}</button>`:`<span class="llnote">${esc(lt('micOff'))}</span>`}</div>
  ${r?`<div class="llfb ${r.sim>=.6?'ok':'bad'}">${esc(lt('youSaid'))}: “${esc(r.said)}” — ${r.sim>=.6?'✅ '+esc(lt('correct')):'🔁 '+esc(lt('wrong'))+' '+esc(lt('retry'))}</div>`:''}</div>`}).join('');
 return `${back}<div class="card llhero"><p class="eye" style="color:var(--pri)">${esc(title)}</p><h2>${esc(sub||lt('sample'))}</h2><p>${DF(L.intro)}</p><p class="llnote">${llBadge(L)}</p>
 <div class="chips"><a class="chip" href="#llR">📖 ${esc(lt('reading'))}</a><a class="chip" href="#llW">✍️ ${esc(lt('writing'))}</a><a class="chip" href="#llS">🗣️ ${esc(lt('speaking'))}</a></div></div>
 <div class="card llsec" id="llR"><h3>📖 ${esc(lt('words'))} · 🎧 ${esc(lt('listening'))}</h3><div class="llitems">${items}</div></div>
 <div class="card llsec" id="llP"><h3>📰 ${esc(lt('passage'))}</h3><p class="llpass">${TG(L.reading.text)}</p><button class="btn ghost sm" onclick="llSay(${esc(JSON.stringify(L.reading.text))})">🔊 ${esc(lt('play'))}</button><details><summary>${esc(lt('showMeaning'))}</summary><p>${DF(L.reading.meaning)}</p></details></div>
 ${tr}<div class="card llsec" id="llW"><h3>✍️ ${esc(lt('writing'))}</h3>${wr}</div><div class="card llsec" id="llS"><h3>🗣️ ${esc(lt('speaking'))}</h3>${sp}</div>
 <button class="btn p llwide llbig" onclick="llPractice()">🎯 ${esc(lt('practice'))} →</button>`};
LLV.run=s=>{const R=LL.run;const q=R.qs[R.i];const tot=R.mode==='any'?'∞':R.qs.length;const res=R.res;let body='';
 const fb=()=>res?res.checking?`<div class="llfb">⏳ ${esc(lt('checking'))}</div>`:`<div class="llfb big ${res.ok?'ok':'bad'}">${res.ok?llBurst()+'✅ '+esc(lt('correct')):'❌ '+esc(lt('wrong'))}
  ${!res.ok&&q.type!=='mcq'&&q.type!=='match'?`<div>${esc(lt('answer'))}: ${TG(res.fix||q.a)}</div>`:''}${!res.ok&&q.type==='mcq'?`<div>${esc(lt('answer'))}: ${DF(q.o[q.a])}</div>`:''}${res.said!==undefined&&(q.type==='speak')?`<div>${esc(lt('youSaid'))}: “${esc(res.said)}”</div>`:''}
  ${res.fb?`<div>${DF(res.fb)}</div>`:''}${q.ex?`<div class="llex">💡 ${DF(q.ex)}</div>`:''}</div><button class="btn p llwide llbig" onclick="llNext()">${esc(lt('next'))} →</button>`:'';
 const input=(ph)=>`<input id="llIn" class="llin big" lang="${s.tgt}" dir="auto" style="${ffam(s.tgt)}" placeholder="${esc(ph||lt('typeAns'))}" ${res?'disabled':''} onkeydown="if(event.key==='Enter')llAns(this.value)" autocomplete="off"><button class="btn p llwide llbig" ${res?'hidden':''} onclick="llAns(document.getElementById('llIn').value)">${esc(lt('check'))}</button>`;
 if(q.type==='mcq')body=`<h3>${esc(lt('mcqT'))}</h3><p class="llq">${DF(q.q)}</p><div class="llopts">${q.o.map((o,i)=>`<button class="llopt${res?(i===q.a?' ok':res.said===i?' bad':''):''}" ${res?'disabled':''} onclick="llAns(${i})" dir="auto">${esc(o)}</button>`).join('')}</div>`;
 else if(q.type==='fill')body=`<h3>${esc(lt('fillT'))}</h3><p class="llq">${TG(q.q)}</p>${input()}`;
 else if(q.type==='translate')body=`<h3>${esc(lt('transT'))}</h3><p class="llq">${DF(q.q)}</p>${input()}`;
 else if(q.type==='listen')body=`<h3>${esc(lt('listenT'))}</h3><button class="llplay" onclick="llSay(${esc(JSON.stringify(q.a))})">🔊</button>${input()}`;
 else if(q.type==='speak')body=`<h3>${esc(lt('speakT'))}</h3><p class="llq">${TG(q.a)}</p><div class="row" style="justify-content:center"><button class="btn ghost" onclick="llSay(${esc(JSON.stringify(q.a))})">🔊 ${esc(lt('play'))}</button>${llHasMic()&&!res?`<button class="btn llmic" id="llMicB" onclick="llMic(this,t=>llAns(t))">🎤 ${esc(lt('sayIt'))}</button>`:''}</div><p id="llLive" class="llnote" style="text-align:center"></p>${res?'':`<p class="llnote">${esc(llHasMic()?lt('or'):lt('micOff'))}</p>`+input()}`;
 else if(q.type==='match'){if(!LL.m)LL.m={sel:null,done:[],bad:0,R:llShuf(q.pairs.map((_,i)=>i)),flash:null};const M=LL.m;
  body=`<h3>${esc(lt('matchT'))}</h3><div class="llmatch"><div>${q.pairs.map((p,i)=>`<button class="llmb${M.done.includes(i)?' ok':M.sel===i?' sel':''}" ${M.done.includes(i)||res?'disabled':''} onclick="llMatch('L',${i})">${TG(p[0])}</button>`).join('')}</div>
  <div>${M.R.map((pi,j)=>`<button class="llmb${M.done.includes(pi)?' ok':M.flash===j?' bad':''}" ${M.done.includes(pi)||res?'disabled':''} onclick="llMatch('R',${j})" dir="auto">${esc(q.pairs[pi][1])}</button>`).join('')}</div></div>`}
 if(res&&res.said===undefined)res.said=null;
 return `<div class="llrunh"><button class="btn ghost sm" onclick="${R.mode==='any'?'llFinish()':`llGo('${R.mode==='lesson'?'lesson':'home'}')`}">${R.mode==='any'?'■ '+esc(lt('finish')):'✕'}</button><b>${R.i+1} / ${tot}</b><span>⭐ ${R.xp}</span></div>
 ${R.mode!=='any'?`<div class="llbar"><i style="width:${Math.round(100*R.i/R.qs.length)}%"></i></div>`:''}<div class="card llqc">${body}${fb()}</div>`};
LLV.result=s=>{const R=LL.run;const test=R.mode==='test';const pass=R.pct>=70;
 return `<div class="card llres">${R.pct>=70?llBurst(20):''}<div class="llring" style="--p:${R.pct}"><b>${R.pct}%</b></div><div class="llstars3">${[40,70,90].map(x=>`<i class="${R.pct>=x?'':'off'}">⭐</i>`).join('')}</div><h2>${test?(pass?'🏅 '+esc(lt('passed')):'📚 '+esc(lt('failed'))):R.mode==='lesson'?'🎉 '+esc(lt('finishLesson')):'🎉 '+esc(lt('score'))}</h2>
 <p>${esc(lt('score'))}: <b>${R.right} / ${R.n}</b> · ⭐ +${R.xp} ${esc(lt('xpGot'))}</p>${test&&pass?`<p class="llbadge big">🏅 ${esc(lt(LL_LEVELS[R.lv].id))} · ${esc(lt('badge'))}</p>`:''}${test?`<p class="llnote">${esc(lt('pass70'))}</p>`:''}
 <div class="row" style="justify-content:center">${R.mode==='lesson'?`<button class="btn ghost" onclick="llGo('lesson')">← ${esc(lt('back'))}</button>`:''}<button class="btn p" onclick="llGo('home')">${esc(lt('next'))} →</button></div></div>`};
LLV.words=s=>{const ws=s.words.filter(w=>w.k===llKey(s));return llTop(s)+`<button class="btn ghost sm" onclick="llGo('home')">← ${esc(lt('back'))}</button><div class="card llsec"><h3>📌 ${esc(lt('saved'))}</h3>
 ${ws.length?`<div class="llitems">${ws.map(x=>`<div class="llitem"><div class="llit">${TG(x.t)}<div class="llib"><button class="llic" onclick="llSay(${esc(JSON.stringify(x.t))})">🔊</button><button class="llic on" onclick="llStar(${esc(JSON.stringify(x.t))})">★</button></div></div>${x.p?`<div class="llpr">🗣️ ${DF(x.p)}</div>`:''}<div class="llm"><b>${DF(x.m)}</b></div></div>`).join('')}</div>`:`<p class="dim">${esc(lt('noWords'))}</p>`}</div>`};
LLV.tutor=s=>{const ch=LL.chat||(LL.chat=[]);return llTop(s)+`<button class="btn ghost sm" onclick="llGo('home')">← ${esc(lt('back'))}</button><div class="card llchat"><h3>💬 ${esc(lt('tutor'))}</h3>
 <div class="llmsgs" id="llMsgs"><div class="llb ai" dir="auto">${esc(lt('tutorHi'))}</div>${ch.map(m=>`<div class="llb ${m.r}" dir="auto">${esc(m.t)}</div>`).join('')}</div>
 ${llAIok()?`<div class="llrow"><input id="llAsk" class="llin" dir="auto" placeholder="${esc(lt('ask'))}" onkeydown="if(event.key==='Enter')llTutor()"><button class="btn p" id="llSend" onclick="llTutor()">${esc(lt('send'))}</button></div>`:`<p class="llnote">⚠️ ${esc(lt('aiOff'))}</p>`}</div>`};
async function llTutor(){const inp=document.getElementById('llAsk');const msg=(inp.value||'').trim();if(!msg||LL.chatBusy)return;const s=llS(),D=LLL(s.def),T2=LLL(s.tgt);LL.chat.push({r:'me',t:msg});LL.chatBusy=true;render();
 const box=document.getElementById('llMsgs');const b=document.createElement('div');b.className='llb ai';b.dir='auto';b.textContent='…';box.appendChild(b);box.scrollTop=box.scrollHeight;
 const hist=LL.chat.slice(-10,-1).map(m=>(m.r==='me'?'Student: ':'Tutor: ')+m.t).join('\n');
 try{const r=await llAsk(`You are a friendly, patient language tutor on Saurabh Eduverse for school students. The student's default language is ${D[2]} (${D[1]}); they are learning ${T2[2]} (${T2[1]}).
Always reply in ${D[2]} using its own script. Write any ${T2[2]} words or example sentences in ${T2[2]} script, followed by their pronunciation in ${D[2]} script in brackets. Keep replies short (under 120 words), accurate and encouraging. If the question is not about learning languages, gently bring the student back to language learning.
${hist?'Conversation so far:\n'+hist+'\n':''}Student: ${msg}
Tutor:`,{cache:false,onText:({text})=>{b.textContent=text;box.scrollTop=box.scrollHeight}});LL.chat.push({r:'ai',t:r.trim()});const st=llS();llActive(st);llSave(st)}
 catch(e){LL.chat.push({r:'ai',t:llErr(e)})}LL.chatBusy=false;render();const m=document.getElementById('llMsgs');if(m)m.scrollTop=m.scrollHeight;const a=document.getElementById('llAsk');if(a)a.focus()}

V.langhub=()=>{llInitCaps();const s=llS();let body;
 if(!s.def||LL.v==='setup1')body=llSetup(1);else if(!s.tgt||LL.v==='setup2')body=llSetup(2);else if(LL.v==='run'&&!LL.run)body=LLV.home(s);else body=(LLV[LL.v]||LLV.home)(s);
 const D=LLL(s.def||'en');if(s.def)llFont(s.def);
 return `<section class="wrap ll" dir="${D[5]&&s.def?'rtl':'ltr'}" lang="${s.def||'en'}" style="${s.def?ffam(s.def):''}"><div class="llhead"><h1>🗣️ ${esc(lt('hub'))}</h1><p class="dim">${esc(lt('hubS'))}</p></div>${body}</section>`};
const _llR=render;render=function(){_llR.apply(this,arguments);if(view==='langhub')llTraceInit()};
NAV.splice(4,0,['langhub','🗣️']);
Object.assign(T.en,{langhub:'Languages'});if(T.hi)T.hi.langhub='भाषाएँ';if(T.gu)T.gu.langhub='ભાષાઓ';
llInitCaps();
/* home promo */
const _homeLL=V.home;V.home=()=>{const h=_homeLL();const i=h.indexOf('</section>');const promo=`<section class="reveal"><div class="card llpromo" onclick="go('langhub')" role="button" tabindex="0"><div><p class="eye">New · Language Learning Hub</p><h2>Learn any language in <em>your</em> language 🗣️</h2><p class="dim">Hindi, Gujarati, Urdu, Tamil… English, French, Japanese and more. Reading, writing, listening and speaking with an AI tutor.</p></div><div class="llfl"><span>अ</span><span>A</span><span>ગ</span><span>ع</span><span>あ</span><span>한</span></div></div></section>`;return i<0?h+promo:h.slice(0,i+10)+promo+h.slice(i+10)};
/* admin: optional AI endpoint for self-hosting */
if(typeof A!=='undefined'&&A.integrations){const _aiLL=A.integrations;A.integrations=()=>_aiLL()+`<div class="card" style="margin-top:14px"><h3>🗣️ Language Hub AI</h3>
<p>Status: <b>${LLC.sample?'✅ Connected (Claude, in this private preview)':store.get('aiEndpoint','')?'⚙️ Custom endpoint set':'❌ Not configured'}</b></p>
<p class="dim">Inside the Claude preview, lessons, answer checking and the tutor use Claude automatically. On your own hosting (e.g. Hostinger) the browser cannot hold a secret API key safely, so you need a small server endpoint that accepts <code>POST {"prompt":"…"}</code> and returns <code>{"text":"…"}</code> (for example a Firebase Cloud Function or PHP script that calls an AI API with your key). Paste its URL here.</p>
<div class="llrow"><input id="aiEp" class="llin" placeholder="https://your-domain/api/ai" value="${esc(store.get('aiEndpoint',''))}"><button class="btn p sm" onclick="store.set('aiEndpoint',document.getElementById('aiEp').value.trim());alert('Saved');render()">Save</button></div></div>`}
/* styles */
(function(){const st=document.createElement('style');st.textContent=`
.ll{padding-block:18px 40px;width:100%;box-sizing:border-box}.llhead h1{font-size:clamp(1.5rem,4vw,2.2rem)}.llhead{margin-bottom:12px}
.ll .card{margin-bottom:14px}.llhero{background:linear-gradient(135deg,var(--t1),var(--t2))}
.llsteps{display:flex;align-items:center;gap:8px;margin-bottom:10px}.llsteps span{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--sf);border:2px solid var(--line);font-weight:800}.llsteps span.on{background:var(--pri);color:#fff;border-color:var(--pri)}.llsteps span.ok{background:var(--ok);color:#fff;border-color:var(--ok)}.llsteps i{width:40px;height:3px;background:var(--line);border-radius:3px}
.llgh{margin:18px 0 10px;font-size:1.05rem}.llgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
@media(min-width:640px){.llgrid{grid-template-columns:repeat(3,1fr)}}@media(min-width:980px){.llgrid{grid-template-columns:repeat(5,1fr)}}
.llang{min-height:84px;border-radius:18px;border:2px solid var(--line);background:var(--sf);color:var(--ink);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;padding:10px;transition:transform .15s,border-color .15s,box-shadow .15s;box-shadow:var(--sh)}
.llang b{font-size:1.35rem;line-height:1.5}.llang small{font:700 .82rem var(--b);color:var(--dim)}.llang:hover:not(:disabled){transform:translateY(-3px);border-color:var(--sky)}.llang.on{border-color:var(--pri);background:var(--t1)}.llang:disabled{opacity:.35;cursor:not-allowed}
.llpair{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.llpl{display:flex;flex-direction:column;align-items:center;border:2px solid var(--line);background:var(--sf);border-radius:16px;padding:8px 16px;cursor:pointer;color:var(--ink);min-width:110px}.llpl b{font-size:1.3rem;line-height:1.5}.llpl small{color:var(--dim);font-weight:700}.llpl.t{border-color:var(--pri)}.llarrow{font-size:1.5rem;color:var(--pri)}[dir=rtl] .llarrow{transform:scaleX(-1)}
.llstats{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.llstats span{background:var(--sf);border:1px solid var(--line);border-radius:999px;padding:6px 12px;font-size:.9rem}
.llacts{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px}@media(min-width:760px){.llacts{grid-template-columns:repeat(4,1fr)}}
.llact{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;justify-content:center;border-radius:18px;border:0;cursor:pointer;font-size:1.6rem;color:var(--ink);background:var(--sf);box-shadow:var(--sh);transition:transform .15s}.llact b{font:800 .9rem var(--b)}.llact:nth-child(1){background:var(--t3)}.llact:nth-child(2){background:var(--t2)}.llact:nth-child(3){background:var(--t4)}.llact:nth-child(4){background:var(--t1)}.llact:hover{transform:translateY(-3px)}
.lllvls{display:grid;gap:14px}@media(min-width:980px){.lllvls{grid-template-columns:repeat(3,1fr);align-items:start}}
.lllv{border-top:6px solid var(--c)}.lllv.lk{opacity:.7}.llvh{display:flex;gap:12px;align-items:center;margin-bottom:10px}.llvi{font-size:2rem;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--sf2)}.llvh small{color:var(--dim)}
.llbar{height:12px;border-radius:99px;background:var(--line);overflow:hidden;margin:8px 0 12px}.llbar i{display:block;height:100%;background:linear-gradient(90deg,var(--teal),var(--pri),var(--pur));border-radius:99px;transition:width .6s}
.llls{display:grid;gap:8px;margin-bottom:12px}.lles{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:8px 12px;border-radius:14px;border:1.5px solid var(--line);background:var(--sf2);cursor:pointer;color:var(--ink);text-align:start;font-family:inherit;font-size:1rem;transition:.15s}
.lles:hover:not(:disabled){border-color:var(--c);transform:translateX(3px)}.lles:disabled{opacity:.5;cursor:not-allowed}.lles .n{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--sf);border:2px solid var(--c);font-weight:800}.lles.d .n{background:var(--ok);border-color:var(--ok);color:#fff}
.lles .lt{flex:1;font-weight:800;display:flex;flex-direction:column}.lles .lt small{font-weight:600;color:var(--dim);font-family:var(--b)}.lles em{font-style:normal;font-weight:800;color:var(--ok)}
.llbadge{display:inline-block;background:linear-gradient(135deg,#FFD86B,#F6A943);color:#1B2A4E;border-radius:999px;padding:2px 10px;font-size:.8rem;font-weight:800}.llbadge.big{font-size:1.05rem;padding:8px 18px;margin:8px 0}
.llwide{width:100%;justify-content:center}.llbig{min-height:54px;font-size:1.05rem;margin-top:10px}.llnote{color:var(--dim);font-size:.88rem;margin-top:6px}
.llwarn{border:2px dashed var(--yel);background:var(--t4)}
.llitems{display:grid;gap:10px}@media(min-width:640px){.llitems{grid-template-columns:repeat(2,1fr)}}@media(min-width:1000px){.llitems{grid-template-columns:repeat(3,1fr)}}
.llitem{border:1.5px solid var(--line);border-radius:16px;padding:12px 14px;background:var(--sf2)}.llit{display:flex;justify-content:space-between;align-items:center;gap:8px}.tg{font-size:1.3rem;font-weight:800;color:var(--pri);line-height:1.6}.llq .tg,.llpass .tg{font-size:1.4rem}
.llib{display:flex;gap:6px}.llic{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--sf);font-size:1.15rem;cursor:pointer;color:var(--yel)}.llic.on{background:var(--t4)}.llpr,.llm{font-size:.95rem;margin-top:4px;color:var(--dim)}.llpr b,.llm b{color:var(--ink)}
.llsec h3{margin-bottom:12px}.llpass{background:var(--sf2);border-radius:14px;padding:14px;margin-bottom:10px}.ll details{margin-top:10px}.ll summary{cursor:pointer;font-weight:800;color:var(--pri)}
.llwq{padding:12px 0;border-bottom:1px dashed var(--line)}.llwq:last-child{border:0}.llrow{display:flex;gap:8px;margin-top:8px}.llin{flex:1;min-width:0;border:2px solid var(--line);border-radius:14px;padding:12px 14px;font-size:1.1rem;background:var(--sf);color:var(--ink)}.llin:focus{outline:none;border-color:var(--pri)}.llin.big{width:100%;font-size:1.25rem;margin-top:12px}
.llfb{margin-top:10px;border-radius:14px;padding:10px 14px;font-weight:700}.llfb:empty{display:none}.llfb.ok{background:#DCFCE7;color:#14532D;border:2px solid var(--ok)}.llfb.bad{background:#FEE2E2;color:#7F1D1D;border:2px solid var(--bad)}.llfb.big{font-size:1.05rem}.llfb .tg{font-size:1.1rem}.llfb div{margin-top:6px;font-weight:600}.llex{opacity:.9}
[data-theme=dark] .llfb.ok{background:#0F2E1C;color:#BBF7D0}[data-theme=dark] .llfb.bad{background:#3A1214;color:#FECACA}
.lltrw{display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:12px}#llTrace{width:min(300px,80vw);aspect-ratio:1;border:3px dashed var(--sky);border-radius:20px;background:var(--sf2);touch-action:none;cursor:crosshair}
.llmic{background:var(--pur);border-color:var(--pur);color:#fff}.llmic.rec{background:var(--bad);border-color:var(--bad);animation:llpulse 1s infinite}@keyframes llpulse{50%{box-shadow:0 0 0 10px rgba(220,38,38,.15)}}
.llrunh{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:1.05rem}.llqc{max-width:720px;margin:0 auto}.llqc h3{color:var(--dim);font-size:1rem;margin-bottom:8px}.llq{font-size:1.25rem;font-weight:700;margin-bottom:12px;line-height:1.6}
.llopts{display:grid;gap:10px}@media(min-width:640px){.llopts{grid-template-columns:1fr 1fr}}.llopt{min-height:60px;border-radius:16px;border:2px solid var(--line);background:var(--sf2);font-weight:700;font-size:1.15rem;font-family:inherit;color:var(--ink);cursor:pointer;padding:10px 14px;text-align:start;transition:.15s}.llopt:hover:not(:disabled){border-color:var(--pri)}
.llopt.ok,.llmb.ok{background:#DCFCE7;border-color:var(--ok);color:#14532D}.llopt.bad,.llmb.bad{background:#FEE2E2;border-color:var(--bad);color:#7F1D1D;animation:llshake .3s}@keyframes llshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.llplay{display:block;margin:10px auto;width:96px;height:96px;border-radius:50%;border:0;background:linear-gradient(135deg,var(--sky),var(--pri));font-size:2.6rem;cursor:pointer;box-shadow:0 10px 24px rgba(47,143,232,.35)}
.llmatch{display:grid;grid-template-columns:1fr 1fr;gap:10px}.llmatch>div{display:grid;gap:8px}.llmb{min-height:58px;border-radius:14px;border:2px solid var(--line);background:var(--sf2);cursor:pointer;color:var(--ink);font-weight:700;font-size:1.05rem;font-family:inherit;padding:6px 10px}.llmb .tg{font-size:1.1rem}.llmb.sel{border-color:var(--pri);background:var(--t1)}
.llres{text-align:center;max-width:560px;margin:0 auto}.llring{--p:0;width:130px;height:130px;border-radius:50%;margin:0 auto 12px;display:grid;place-items:center;background:conic-gradient(var(--ok) calc(var(--p)*1%),var(--line) 0)}.llring b{width:100px;height:100px;border-radius:50%;background:var(--sf);display:grid;place-items:center;font-size:1.6rem}
.llload{text-align:center;padding:40px 20px}.llspin{width:54px;height:54px;border-radius:50%;border:6px solid var(--line);border-top-color:var(--pri);margin:0 auto 14px;animation:llspin 1s linear infinite}@keyframes llspin{to{transform:rotate(360deg)}}
.llchat{max-width:760px}.llmsgs{display:flex;flex-direction:column;gap:8px;max-height:55vh;overflow:auto;padding:4px;margin-bottom:8px}.llb{max-width:85%;padding:10px 14px;border-radius:16px;white-space:pre-wrap;line-height:1.6}.llb.ai{background:var(--t1);align-self:flex-start}.llb.me{background:var(--pri);color:#fff;align-self:flex-end}
.llpromo{display:flex;justify-content:space-between;align-items:center;gap:16px;cursor:pointer;background:linear-gradient(135deg,var(--t3),var(--t2));margin-top:18px}.llpromo em{color:var(--pur)}.llfl{display:grid;grid-template-columns:repeat(3,52px);gap:8px;flex:none}.llfl span{width:52px;height:52px;border-radius:14px;background:var(--sf);display:grid;place-items:center;font-size:1.5rem;font-weight:800;color:var(--pri);box-shadow:var(--sh);animation:llbob 3s ease-in-out infinite}.llfl span:nth-child(2n){animation-delay:.5s;color:var(--pur)}.llfl span:nth-child(3n){animation-delay:1s;color:var(--teal)}@keyframes llbob{50%{transform:translateY(-6px)}}
@media(max-width:600px){.llpromo{flex-direction:column;align-items:flex-start}.llfl{grid-template-columns:repeat(6,40px)}.llfl span{width:40px;height:40px;font-size:1.15rem}}
[lang=ur] .llang b,[lang=ur].ll,.tg[lang=ur]{line-height:2}
@media(prefers-reduced-motion:reduce){.llfl span,.llmic.rec,.llspin,.llopt.bad,.llmb.bad{animation:none}.llang,.lles,.llact{transition:none}}`;document.head.appendChild(st)})();

/* ===== Language Hub: joyful visual theme ===== */
const LLG={hi:'अ',en:'Aa',gu:'ક',ur:'ا',mr:'म',bn:'অ',ta:'அ',te:'అ',kn:'ಕ',ml:'മ',pa:'ਪ',or:'ଅ',as:'অ',sa:'श',fr:'Ç',es:'Ñ',de:'ß',ar:'ض',ja:'あ',zh:'中',ko:'한',ru:'Ж',it:'È',pt:'Ã'};
const LLPAL=[['#FF8A65','#FF4F8B'],['#4FC3F7','#2F7BEA'],['#5EE7B0','#10B39B'],['#B794F6','#7A5AF8'],['#FFD54F','#FB923C'],['#F9A8D4','#E1408C'],['#67E8F9','#0EA5E9'],['#BEF264','#22C55E'],['#FDA4AF','#F43F5E'],['#A5B4FC','#6366F1'],['#FCD34D','#EAB308'],['#5EEAD4','#0D9488']];
const LLLV=[['#34D399','#0EA5A4'],['#60A5FA','#6366F1'],['#C084FC','#EC4899']];
const llPal=i=>LLPAL[i%LLPAL.length];
const LLMASCOT=`<svg viewBox="0 0 140 140" class="llmasc" aria-hidden="true"><defs><radialGradient id="lmg" cx=".35" cy=".3"><stop offset="0" stop-color="#9BDBFF"/><stop offset="1" stop-color="#2F7BEA"/></radialGradient></defs>
<path d="M26 66a44 44 0 0 1 88 0" fill="none" stroke="#FDE68A" stroke-width="7" stroke-linecap="round"/><circle cx="70" cy="78" r="44" fill="url(#lmg)" stroke="#fff" stroke-width="3"/>
<path d="M42 54c10-7 23-3 21 8s-14 8-18 16-13 2-13-8 2-12 10-16z" fill="#6EE7B7"/><path d="M88 96c8-4 18 0 16 8s-12 10-18 6-6-10 2-14z" fill="#6EE7B7"/>
<rect x="16" y="60" width="17" height="30" rx="8.5" fill="#FB923C"/><rect x="107" y="60" width="17" height="30" rx="8.5" fill="#FB923C"/>
<ellipse cx="56" cy="76" rx="7.5" ry="9.5" fill="#fff"/><ellipse cx="84" cy="76" rx="7.5" ry="9.5" fill="#fff"/><circle class="lleye" cx="57" cy="78" r="4.3" fill="#1B2A4E"/><circle class="lleye" cx="85" cy="78" r="4.3" fill="#1B2A4E"/>
<circle cx="58.6" cy="76.4" r="1.5" fill="#fff"/><circle cx="86.6" cy="76.4" r="1.5" fill="#fff"/><path d="M59 94q11 10 22 0" fill="#fff" stroke="#1B2A4E" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="46" cy="90" r="5.5" fill="#FF8FB1" opacity=".75"/><circle cx="94" cy="90" r="5.5" fill="#FF8FB1" opacity=".75"/></svg>`;
const LLHELLO=['नमस्ते','Hello','કેમ છો','¡Hola!','こんにちは','سلام','Bonjour','안녕','வணக்கம்','Ciao'];
function llBurst(n){n=n||14;const em=['🎉','⭐','✨','💖','🌟','🎊'];let h='';for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2,d=70+Math.random()*60;h+=`<span style="--x:${Math.round(Math.cos(a)*d)}px;--y:${Math.round(Math.sin(a)*d-30)}px;--r:${Math.round(Math.random()*360)}deg;animation-delay:${(Math.random()*.15).toFixed(2)}s">${em[i%em.length]}</span>`}return `<div class="llburst" aria-hidden="true">${h}</div>`}

/* colourful language cards */
llLangBtn=function(step,L,s){const dis=step===2&&L[0]===s.def;const on=(step===1?s.def:s.tgt)===L[0];llFont(L[0]);const k=LL_LANGS.indexOf(L);const[g1,g2]=llPal(k);
 return `<button class="llang${on?' on':''}" style="--g1:${g1};--g2:${g2}" ${dis?'disabled':''} onclick="llPick(${step},'${L[0]}')" lang="${L[0]}"><span class="llgl" style="${ffam(L[0])}">${LLG[L[0]]||'Aa'}</span><b dir="${L[5]?'rtl':'ltr'}" style="${ffam(L[0])}">${L[1]}</b><small>${L[2]}</small>${on?'<i class="llck">✓</i>':''}</button>`};

/* top: pair + colourful stats */
llTop=function(s){const D=LLL(s.def),T2=LLL(s.tgt);llFont(s.def);llFont(s.tgt);const mis=s.mis.filter(m=>m.k===llKey(s)).length,ws=s.words.filter(w=>w.k===llKey(s)).length;
 const pi=c=>llPal(LL_LANGS.findIndex(x=>x[0]===c));const[a1,a2]=pi(D[0]),[b1,b2]=pi(T2[0]);
 return `<div class="card llpaircard"><div class="llpair"><button class="llpl" style="--g1:${a1};--g2:${a2}" onclick="llGo('setup1')" title="${esc(lt('change'))}"><span class="llgl sm" style="${ffam(D[0])}">${LLG[D[0]]}</span><span><b style="${ffam(D[0])}">${D[1]}</b><small>${D[2]}</small></span></button>
 <span class="llarrow">✈️</span><button class="llpl" style="--g1:${b1};--g2:${b2}" onclick="llGo('setup2')" title="${esc(lt('change'))}"><span class="llgl sm" style="${ffam(T2[0])}">${LLG[T2[0]]}</span><span><b style="${ffam(T2[0])}">${T2[1]}</b><small>${T2[2]}</small></span></button></div>
 <div class="llstats"><span class="s1">🔥 <b>${s.st.n}</b> ${esc(lt('streak'))}</span><span class="s2">⭐ <b>${s.xp}</b> ${esc(lt('xp'))}</span><span class="s3">📌 <b>${ws}</b> ${esc(lt('saved'))}</span><span class="s4">🎯 <b>${mis}</b> ${esc(lt('mistakes'))}</span></div></div>`};

/* home: action tiles + winding lesson path */
LLV.home=s=>{const P=llP(s);let unlocked=true;const T=llTeacher();const OFF=[0,18,30,18,0,-18,-30,-18];
 const lv=LL_LEVELS.map((L,li)=>{const open=unlocked||T;const n=L.lessons.length;const d=L.lessons.filter((_,i)=>P.done[li+'-'+i]!==undefined).length;const passed=P.pass[L.id];unlocked=open&&!!passed;let prevDone=true,curSet=false;const[g1,g2]=LLLV[li];
  const ls=L.lessons.map((t,i)=>{const sc=P.done[li+'-'+i];const can=open&&(prevDone||T);prevDone=sc!==undefined;const isCur=can&&sc===undefined&&!curSet;if(isCur)curSet=true;
   const stars=sc===undefined?'':sc>=90?'⭐⭐⭐':sc>=70?'⭐⭐':'⭐';const cls=sc!==undefined?'d':isCur?'cur':'lk';
   return `<div class="llstep" style="--o:${OFF[i%8]}%"><button class="llnode ${cls}" ${can?`onclick="llOpen(${li},${i})"`:'disabled'} aria-label="${esc(lt('lesson'))} ${i+1}">${isCur?`<span class="llgo">▶ ${esc(lt('start'))}</span>`:''}<span class="llni">${sc!==undefined?'✓':can?i+1:'🔒'}</span></button>
   <div class="llnl"><b>${esc(lt('lesson'))} ${i+1}${stars?` <span class="llst">${stars}</span>`:''}</b><small>${esc(llTitle(li,i))}</small></div></div>`}).join('');
  return `<div class="card lllv${open?'':' lk'}" style="--g1:${g1};--g2:${g2}"><div class="llvhd"><span class="llvi">${L.icon}</span><div class="llvt"><h3>${esc(lt(L.id))}</h3><small>${d}/${n} ${esc(lt('lessons'))}${open?'':' · 🔒 '+esc(lt('locked'))}</small></div>${passed?`<span class="llbadge" title="${esc(lt('badge'))}">🏅 ${passed}%</span>`:''}
  <div class="llbar w"><i style="width:${Math.round(100*d/n)}%"></i></div></div><div class="llpath">${ls}</div>
  <button class="lltest" ${d===n&&open?`onclick="llTest(${li})"`:'disabled'}>🏆 ${esc(lt('levelTest'))}</button><p class="llnote" style="text-align:center">${esc(d===n?lt('pass70'):lt('levelDone'))}</p></div>`}).join('');
 const ai=(T?`<p class="llnote llok">👩‍🏫 Teacher mode: all levels and lessons are open for checking.</p>`:'')+llHomeNote(s);
 const act=(c,e,k,f)=>`<button class="llact ${c}" onclick="${f}"><span>${e}</span><b>${esc(lt(k))}</b></button>`;
 return llTop(s)+`<div class="llacts">${act('a1','♾️','anytime','llAnytime()')}${act('a2','💬','tutor',"llGo('tutor')")}${act('a3','📌','saved',"llGo('words')")}${act('a4','🔁','review','llMistakes()')}</div>`+ai+`<div class="lllvls">${lv}</div>`};

/* hero banner for the whole hub */
const _llHub=V.langhub;V.langhub=()=>{const h=_llHub();const s=llS();
 const glyphs=['अ','A','ક','ع','あ','한','中','ß','ਕ','த','Ж','ñ','অ','ಕ'];
 const fl=glyphs.map((g,i)=>`<i style="left:${(i*7.3+3)%96}%;top:${(i*37)%80+5}%;animation-delay:${(i%7)*.6}s;font-size:${1+(i%4)*.35}rem">${g}</i>`).join('');
 const hello=LLHELLO.map((w,i)=>`<span style="animation-delay:${i*2}s">${w}</span>`).join('');
 const banner=`<div class="llbanner"><div class="llfloat" aria-hidden="true">${fl}</div><div class="llbtxt"><h1>🗣️ ${esc(lt('hub'))}</h1><p>${esc(lt('hubS'))}</p></div><div class="llmwrap">${LLMASCOT}<div class="llhello" aria-hidden="true">${hello}</div></div>
 <svg class="llwave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C150 40 300 0 450 18 S750 40 900 16 1100 6 1200 20 V40 H0z" fill="var(--bg)"/></svg></div>`;
 return h.replace(/<div class="llhead">[\s\S]*?<\/div>/,banner)};

/* styles */
(function(){const st=document.createElement('style');st.textContent=`
.ll{position:relative;isolation:isolate}
.ll::before{content:"";position:absolute;inset:0 -20px;z-index:-1;pointer-events:none;background:radial-gradient(420px 300px at 0% 20%,rgba(122,90,248,.10),transparent 70%),radial-gradient(380px 300px at 100% 45%,rgba(236,72,153,.09),transparent 70%),radial-gradient(420px 320px at 10% 85%,rgba(20,184,166,.10),transparent 70%),radial-gradient(360px 280px at 95% 95%,rgba(246,195,67,.12),transparent 70%)}
/* banner */
.llbanner{position:relative;overflow:hidden;border-radius:28px;padding:26px 22px 44px;margin-bottom:16px;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;
 background:linear-gradient(125deg,#6D5BFF 0%,#A855F7 30%,#EC4899 62%,#FB923C 88%,#FACC15 100%);background-size:200% 200%;animation:llgrad 12s ease infinite;box-shadow:0 18px 40px rgba(168,85,247,.28)}
@keyframes llgrad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.llbtxt{position:relative;z-index:2;max-width:60%}.llbanner h1{font-size:clamp(1.45rem,4.2vw,2.4rem);line-height:1.25;text-shadow:0 3px 12px rgba(0,0,0,.18);color:#fff}.llbanner p{opacity:.95;margin-top:6px;font-weight:600}
.llfloat{position:absolute;inset:0;z-index:1}.llfloat i{position:absolute;font-style:normal;font-weight:800;color:rgba(255,255,255,.22);animation:llfloat 7s ease-in-out infinite}
@keyframes llfloat{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-14px) rotate(6deg)}}
.llmwrap{position:relative;z-index:2;flex:none;width:130px;height:130px}.llmasc{width:100%;height:100%;filter:drop-shadow(0 10px 18px rgba(0,0,0,.22));animation:llbob2 3.2s ease-in-out infinite}
@keyframes llbob2{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}}
.lleye{animation:llblink 4.5s infinite;transform-origin:center;transform-box:fill-box}@keyframes llblink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
.llhello{position:absolute;top:-6px;inset-inline-end:78%;width:120px;height:34px}.llhello span{position:absolute;inset-inline-end:0;top:0;white-space:nowrap;background:#fff;color:#7A5AF8;font-weight:800;padding:5px 12px;border-radius:16px 16px 4px 16px;box-shadow:0 6px 14px rgba(0,0,0,.15);opacity:0;animation:llhi 20s infinite}
@keyframes llhi{0%{opacity:0;transform:translateY(6px) scale(.8)}2%,9%{opacity:1;transform:none}11%,100%{opacity:0;transform:translateY(-6px)}}
.llwave{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:30px;z-index:1}
@media(max-width:560px){.llbanner{padding:20px 16px 40px}.llbtxt{max-width:64%}.llmwrap{width:96px;height:96px}.llhello{inset-inline-end:60%}.llbanner p{font-size:.9rem}}
/* setup step bubble */
.ll .llhero{background:linear-gradient(135deg,#fff,#F5F0FF 50%,#FFF1F7);border:2px solid transparent;background-clip:padding-box;position:relative}
[data-theme=dark] .ll .llhero{background:linear-gradient(135deg,var(--sf),#2A2150 60%,#3A1E33)}
.llsteps span.on{background:linear-gradient(135deg,#A855F7,#EC4899);border-color:transparent;box-shadow:0 6px 14px rgba(236,72,153,.35)}.llsteps i{background:linear-gradient(90deg,#A855F7,#FB923C)}
.llgh{display:inline-flex;align-items:center;gap:8px;background:var(--sf);padding:6px 16px;border-radius:999px;box-shadow:var(--sh)}
/* language cards */
.llang{position:relative;min-height:128px;border:0;border-radius:22px;background:var(--sf);box-shadow:0 8px 20px rgba(30,60,140,.08),inset 0 0 0 2px var(--line);gap:6px;overflow:hidden;transition:transform .2s cubic-bezier(.3,1.6,.5,1),box-shadow .2s}
.llang::after{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:linear-gradient(90deg,var(--g1),var(--g2))}
.llang:hover:not(:disabled){transform:translateY(-5px) rotate(-1deg);box-shadow:0 14px 28px color-mix(in srgb,var(--g2) 35%,transparent),inset 0 0 0 2px var(--g1)}
.llgl{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-size:1.55rem;font-weight:800;color:#fff;background:linear-gradient(135deg,var(--g1),var(--g2));box-shadow:0 6px 14px color-mix(in srgb,var(--g2) 40%,transparent);transform:rotate(-6deg);transition:transform .25s;line-height:1}
.llgl.sm{width:42px;height:42px;font-size:1.25rem;border-radius:13px;flex:none}
.llang:hover .llgl{transform:rotate(6deg) scale(1.08)}.llang b{font-size:1.2rem}
.llang.on{background:linear-gradient(135deg,var(--g1),var(--g2));box-shadow:0 14px 28px color-mix(in srgb,var(--g2) 40%,transparent)}.llang.on b,.llang.on small{color:#fff}.llang.on .llgl{background:rgba(255,255,255,.3)}
.llck{position:absolute;top:10px;inset-inline-end:10px;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--g2);font-style:normal;font-weight:900;display:grid;place-items:center}
/* pair + stats */
.llpaircard{background:linear-gradient(135deg,var(--sf),var(--sf2))}
.llpl{flex-direction:row;gap:10px;border:0;padding:8px 16px 8px 8px;border-radius:18px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff;box-shadow:0 8px 18px color-mix(in srgb,var(--g2) 35%,transparent);transition:transform .2s}
.llpl:hover{transform:translateY(-3px)}.llpl>span:last-child{display:flex;flex-direction:column;align-items:flex-start}.llpl b{font-size:1.2rem}.llpl small{color:rgba(255,255,255,.88)!important}.llpl .llgl{background:rgba(255,255,255,.25);box-shadow:none}
.llarrow{font-size:1.6rem;animation:llfly 2.4s ease-in-out infinite}@keyframes llfly{50%{transform:translateX(6px) translateY(-4px)}}
.llstats span{border:0;font-weight:700;color:#fff;padding:7px 14px;box-shadow:0 5px 12px rgba(0,0,0,.08)}.llstats span b{font-size:1.05rem}
.llstats .s1{background:linear-gradient(135deg,#FB923C,#EF4444)}.llstats .s2{background:linear-gradient(135deg,#FACC15,#F59E0B);color:#4A2C00}.llstats .s3{background:linear-gradient(135deg,#F472B6,#DB2777)}.llstats .s4{background:linear-gradient(135deg,#A78BFA,#7C3AED)}
/* action tiles */
.llact{min-height:108px;border-radius:24px;color:#fff;box-shadow:0 7px 0 rgba(0,0,0,.12),0 12px 24px rgba(0,0,0,.08);transition:transform .15s,box-shadow .15s}
.llact span{width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.28);display:grid;place-items:center;font-size:1.6rem}.llact b{font-size:.95rem;text-shadow:0 1px 3px rgba(0,0,0,.15)}
.llact:hover{transform:translateY(-4px)}.llact:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.12)}
.ll .llact.a1{background:linear-gradient(135deg,#34D399,#059669)}.ll .llact.a2{background:linear-gradient(135deg,#A78BFA,#7C3AED)}.ll .llact.a3{background:linear-gradient(135deg,#FBBF24,#F97316)}.ll .llact.a4{background:linear-gradient(135deg,#F472B6,#E11D48)}
/* level cards + path */
.lllv{border:0;padding:0;overflow:hidden;border-radius:26px}.lllv.lk{opacity:1;filter:saturate(.35)}
.llvhd{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:12px;padding:18px 18px 16px;color:#fff;background:linear-gradient(135deg,var(--g1),var(--g2))}
.llvhd::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.14)}
.llvhd .llvi{width:58px;height:58px;border-radius:18px;background:rgba(255,255,255,.95);font-size:2.1rem;box-shadow:0 6px 14px rgba(0,0,0,.15);display:grid;place-items:center}
.llvt{flex:1}.llvhd h3{color:#fff;font-size:1.35rem}.llvhd small{color:rgba(255,255,255,.92);font-weight:700}
.llbar.w{flex-basis:100%;margin:4px 0 0;background:rgba(255,255,255,.3);height:14px}.llbar.w i{background:linear-gradient(90deg,#FFF59D,#fff)}
.llpath{padding:22px 14px 8px;display:flex;flex-direction:column;align-items:center;gap:14px;background:radial-gradient(circle at 50% 0,color-mix(in srgb,var(--g1) 12%,transparent),transparent 70%)}
.llstep{display:flex;flex-direction:column;align-items:center;transform:translateX(var(--o));max-width:70%;text-align:center}
[dir=rtl] .llstep{transform:translateX(calc(var(--o) * -1))}
.llnode{position:relative;width:72px;height:72px;border-radius:50%;border:0;cursor:pointer;font:800 1.5rem var(--d);color:#fff;transition:transform .15s}
.llnode.d{background:linear-gradient(135deg,#4ADE80,#16A34A);box-shadow:0 7px 0 #15803D,0 12px 20px rgba(22,163,74,.3)}
.llnode.cur{background:linear-gradient(135deg,var(--g1),var(--g2));box-shadow:0 7px 0 color-mix(in srgb,var(--g2) 70%,#000),0 0 0 8px color-mix(in srgb,var(--g1) 25%,transparent);animation:llring 1.8s ease-in-out infinite}
.llnode.lk{background:#D5DEEC;color:#8A9AB8;box-shadow:0 7px 0 #B7C3D8;cursor:not-allowed}[data-theme=dark] .llnode.lk{background:#2B3A5C;box-shadow:0 7px 0 #1C2842}
.llnode:not(:disabled):hover{transform:translateY(-3px) scale(1.05)}.llnode:not(:disabled):active{transform:translateY(5px)}
@keyframes llring{50%{box-shadow:0 7px 0 color-mix(in srgb,var(--g2) 70%,#000),0 0 0 14px color-mix(in srgb,var(--g1) 12%,transparent)}}
.llgo{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--sf);color:var(--g2);font:800 .82rem var(--b);padding:5px 12px;border-radius:12px;box-shadow:0 6px 14px rgba(0,0,0,.12);animation:llbounce 1.4s ease-in-out infinite}
.llgo::after{content:"";position:absolute;top:100%;left:50%;margin-left:-6px;border:6px solid transparent;border-top-color:var(--sf)}
@keyframes llbounce{50%{transform:translateX(-50%) translateY(-5px)}}
.llstep:has(.cur){margin-top:30px}.llnl{margin-top:10px;display:flex;flex-direction:column}.llnl b{font-size:.95rem}.llnl small{color:var(--dim);font-weight:600;font-size:.82rem;line-height:1.35}.llst{font-size:.75rem}
.lltest{display:block;width:calc(100% - 36px);margin:14px 18px 4px;min-height:56px;border:0;border-radius:18px;font:800 1.05rem var(--b);cursor:pointer;color:#5A3A00;background:linear-gradient(135deg,#FDE68A,#F59E0B);box-shadow:0 6px 0 #D97706,0 12px 20px rgba(245,158,11,.3)}
.lltest:disabled{background:var(--line);color:var(--dim);box-shadow:0 6px 0 color-mix(in srgb,var(--line) 70%,#000);cursor:not-allowed}.lltest:not(:disabled):active{transform:translateY(4px);box-shadow:0 2px 0 #D97706}
.lllv .llnote{padding:0 18px 16px}
.llbadge{box-shadow:0 4px 10px rgba(245,158,11,.4);position:relative;z-index:1}
/* lesson page */
.llsec{position:relative;border:0;box-shadow:0 10px 26px rgba(30,60,140,.08);border-top:6px solid var(--sc,var(--pri))}
.llsec h3{display:inline-flex;align-items:center;gap:8px;background:color-mix(in srgb,var(--sc,var(--pri)) 14%,transparent);color:var(--ink);padding:7px 16px;border-radius:999px}
#llR{--sc:#2F8FE8}#llP{--sc:#FB923C}#llT{--sc:#EC4899}#llW{--sc:#7A5AF8}#llS{--sc:#14B8A6}
.llitem{position:relative;border:0;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 14%,var(--sf)),var(--sf));box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--c1) 30%,transparent);padding-inline-start:18px;transition:transform .15s}
.llitem::before{content:"";position:absolute;inset-inline-start:0;top:12px;bottom:12px;width:6px;border-radius:6px;background:linear-gradient(var(--c1),var(--c2))}
.llitem:hover{transform:translateY(-3px)}.llitem .tg{color:var(--c2)}
.llitems .llitem:nth-child(6n+1){--c1:#4FC3F7;--c2:#2F7BEA}.llitems .llitem:nth-child(6n+2){--c1:#F9A8D4;--c2:#DB2777}.llitems .llitem:nth-child(6n+3){--c1:#5EE7B0;--c2:#0D9488}.llitems .llitem:nth-child(6n+4){--c1:#FCD34D;--c2:#EA7A0C}.llitems .llitem:nth-child(6n+5){--c1:#C4B5FD;--c2:#7C3AED}.llitems .llitem:nth-child(6n){--c1:#FDA4AF;--c2:#E11D48}
.llic{border:0;background:var(--sf);box-shadow:0 4px 10px rgba(0,0,0,.08);transition:transform .15s}.llic:hover{transform:scale(1.12) rotate(-6deg)}
.llpass{background:linear-gradient(135deg,#FFF7ED,#FFE4F1);border-radius:20px;position:relative;padding:18px}.llpass::after{content:"";position:absolute;left:28px;bottom:-12px;border:12px solid transparent;border-top-color:#FFE9F0;border-bottom:0}
[data-theme=dark] .llpass{background:linear-gradient(135deg,#3A2A16,#3A1A2C)}[data-theme=dark] .llpass::after{border-top-color:#3A1E2C}
#llTrace{border:4px dashed #F9A8D4;background:repeating-linear-gradient(0deg,transparent 0 59px,rgba(236,72,153,.08) 59px 60px),var(--sf2)}
.ll .chip.on{background:linear-gradient(135deg,#F472B6,#A855F7);color:#fff;border-color:transparent}
/* practice */
.llrunh b{background:linear-gradient(135deg,#A855F7,#EC4899);color:#fff;padding:4px 14px;border-radius:999px}.llrunh span{background:linear-gradient(135deg,#FDE68A,#F59E0B);color:#5A3A00;font-weight:800;padding:4px 12px;border-radius:999px}
.llbar{height:16px;box-shadow:inset 0 2px 4px rgba(0,0,0,.08)}.llbar i{background:linear-gradient(90deg,#34D399,#60A5FA,#A855F7,#EC4899,#FB923C);background-size:200% 100%;animation:llshim 3s linear infinite;position:relative}
.llbar i::after{content:"";position:absolute;left:8px;right:8px;top:3px;height:4px;border-radius:4px;background:rgba(255,255,255,.45)}@keyframes llshim{to{background-position:200% 0}}
.llqc{position:relative;border:0;border-radius:26px;box-shadow:0 14px 34px rgba(122,90,248,.14);background:linear-gradient(180deg,var(--sf),var(--sf2))}
.llqc h3{display:inline-block;background:linear-gradient(135deg,#EDE9FE,#FCE7F3);color:#6D28D9;padding:6px 14px;border-radius:999px}[data-theme=dark] .llqc h3{background:#2E2152;color:#DDD6FE}
.llopts{counter-reset:o}.llopt{display:flex;align-items:center;gap:12px;border:0;box-shadow:inset 0 0 0 2px var(--line),0 5px 0 var(--line);border-radius:18px;transition:transform .12s,box-shadow .12s}
.llopt::before{counter-increment:o;content:counter(o,upper-alpha);flex:none;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;color:#fff;font:800 1rem var(--d);background:var(--oc,#60A5FA)}
.llopt:nth-child(1){--oc:#60A5FA}.llopt:nth-child(2){--oc:#F472B6}.llopt:nth-child(3){--oc:#34D399}.llopt:nth-child(4){--oc:#FBBF24}
.llopt:hover:not(:disabled){transform:translateY(-2px);box-shadow:inset 0 0 0 2px var(--oc),0 7px 0 color-mix(in srgb,var(--oc) 50%,transparent)}.llopt:active:not(:disabled){transform:translateY(4px);box-shadow:inset 0 0 0 2px var(--oc),0 1px 0 var(--line)}
.llopt.ok{box-shadow:inset 0 0 0 3px var(--ok),0 5px 0 #15803D}.llopt.ok::before{content:"✓";background:var(--ok)}.llopt.bad{box-shadow:inset 0 0 0 3px var(--bad),0 5px 0 #B91C1C}.llopt.bad::before{content:"✕";background:var(--bad)}
.llmb{border:0;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--line);border-radius:16px}.llmb.sel{box-shadow:inset 0 0 0 3px #A855F7,0 4px 0 #A855F7;background:#F5F0FF}.llmb.ok{box-shadow:inset 0 0 0 3px var(--ok),0 4px 0 #15803D}
.llin{border-radius:16px;box-shadow:0 4px 0 var(--line)}.llin:focus{border-color:#A855F7;box-shadow:0 4px 0 #C4B5FD}
.llplay{width:112px;height:112px;background:linear-gradient(135deg,#60A5FA,#A855F7,#EC4899);box-shadow:0 8px 0 #7C3AED,0 14px 30px rgba(168,85,247,.35);animation:llpop 2s ease-in-out infinite}.llplay:active{transform:translateY(6px);box-shadow:0 2px 0 #7C3AED}@keyframes llpop{50%{transform:scale(1.06)}}
.llmic{background:linear-gradient(135deg,#A855F7,#EC4899);border:0;box-shadow:0 5px 0 #9D174D}
.llfb{position:relative;border-radius:18px}.llfb.ok{background:linear-gradient(135deg,#DCFCE7,#ECFDF5)}.llfb.bad{background:linear-gradient(135deg,#FEE2E2,#FFF1F2)}
.llburst{position:absolute;left:50%;top:10px;width:0;height:0;pointer-events:none;z-index:5}.llburst span{position:absolute;font-size:1.3rem;opacity:0;animation:llboom .9s ease-out forwards}
@keyframes llboom{0%{opacity:1;transform:translate(0,0) scale(.4) rotate(0)}70%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) scale(1.1) rotate(var(--r))}}
.ll .btn.p{background:linear-gradient(135deg,#6D5BFF,#A855F7 50%,#EC4899);border:0;box-shadow:0 6px 0 #6D28D9,0 12px 22px rgba(168,85,247,.3)}.ll .btn.p:active{transform:translateY(4px);box-shadow:0 2px 0 #6D28D9}
/* results */
.llres{position:relative;border:0;border-radius:28px;background:linear-gradient(160deg,#FFF7ED,#FDF2F8 50%,#EEF2FF);overflow:visible}[data-theme=dark] .llres{background:linear-gradient(160deg,#2A1E10,#2A1530 50%,#1A1F45)}
.llring{width:150px;height:150px;background:conic-gradient(#34D399,#60A5FA,#A855F7,#EC4899,#FB923C calc(var(--p)*1%),var(--line) 0);box-shadow:0 10px 30px rgba(168,85,247,.25)}.llring b{width:116px;height:116px;font-size:2rem}
.llstars3{font-size:2.2rem;letter-spacing:6px;margin:6px 0}.llstars3 i{font-style:normal;display:inline-block;animation:llstar .5s cubic-bezier(.3,1.8,.5,1) both}.llstars3 i:nth-child(2){animation-delay:.15s}.llstars3 i:nth-child(3){animation-delay:.3s}.llstars3 i.off{filter:grayscale(1);opacity:.3}
@keyframes llstar{from{transform:scale(0) rotate(-90deg)}to{transform:none}}
/* chat */
.llchat{border:0;border-radius:26px;box-shadow:0 12px 30px rgba(122,90,248,.12)}.llb.ai{background:linear-gradient(135deg,#EDE9FE,#E0F2FE);border-radius:18px 18px 18px 4px}.llb.me{background:linear-gradient(135deg,#A855F7,#EC4899);border-radius:18px 18px 4px 18px}
[data-theme=dark] .llb.ai{background:linear-gradient(135deg,#2E2152,#16294A)}
.llwarn{border-radius:22px}
@media(prefers-reduced-motion:reduce){.llbanner,.llfloat i,.llmasc,.lleye,.llhello span,.llarrow,.llnode.cur,.llgo,.llbar i,.llplay,.llburst span,.llstars3 i{animation:none!important}.llhello span:first-child{opacity:1}.llburst{display:none}}`;document.head.appendChild(st)})();

/* Built-in Basic + Standard + Advanced courses (generated by content/buildlang.py) */
const LLB_CON=[{"i":["In this lesson you learn the first letters of the {T} script and ten easy words.","इस पाठ में आप {T} लिपि के पहले अक्षर और दस आसान शब्द सीखेंगे।","આ પાઠમાં તમે {T} લિપિના પહેલા અક્ષરો અને દસ સરળ શબ્દો શીખશો."],"w":[["apple","सेब","સફરજન"],["ball","गेंद","દડો"],["cat","बिल्ली","બિલાડી"],["dog","कुत्ता","કૂતરો"],["egg","अंडा","ઈંડું"],["fish","मछली","માછલી"],["girl","लड़की","છોકરી"],["kite","पतंग","પતંગ"],["lion","शेर","સિંહ"],["mango","आम","કેરી"]],"s":[["This is a ball.","यह एक गेंद है।","આ એક દડો છે."],["I see a cat.","मुझे एक बिल्ली दिख रही है।","મને એક બિલાડી દેખાય છે."],["I like mangoes.","मुझे आम पसंद हैं।","મને કેરી ગમે છે."]],"r":["I have a red ball. My dog likes the ball. I eat a mango.","मेरे पास एक लाल गेंद है। मेरे कुत्ते को गेंद पसंद है। मैं एक आम खाता हूँ।","મારી પાસે એક લાલ દડો છે. મારા કૂતરાને દડો ગમે છે. હું એક કેરી ખાઉં છું."]},{"i":["In this lesson you learn more letters of the {T} script and ten more words.","इस पाठ में आप {T} लिपि के और अक्षर तथा दस नए शब्द सीखेंगे।","આ પાઠમાં તમે {T} લિપિના વધુ અક્ષરો અને દસ નવા શબ્દો શીખશો."],"w":[["nest","घोंसला","માળો"],["orange (fruit)","संतरा","નારંગી"],["pen","कलम","પેન"],["queen","रानी","રાણી"],["sun","सूरज","સૂરજ"],["tree","पेड़","ઝાડ"],["umbrella","छाता","છત્રી"],["watch / clock","घड़ी","ઘડિયાળ"],["zebra","ज़ेबरा","ઝીબ્રા"],["yellow","पीला","પીળો"]],"s":[["The sun is hot.","सूरज गरम है।","સૂરજ ગરમ છે."],["I have a pen.","मेरे पास एक कलम है।","મારી પાસે એક પેન છે."],["The tree is big.","पेड़ बड़ा है।","ઝાડ મોટું છે."]],"r":["There is a nest in the tree. The sun is yellow. I have an umbrella.","पेड़ पर एक घोंसला है। सूरज पीला है। मेरे पास एक छाता है।","ઝાડ પર એક માળો છે. સૂરજ પીળો છે. મારી પાસે એક છત્રી છે."]},{"i":["In this lesson you learn to count from 1 to 10 in {T}.","इस पाठ में आप {T} में 1 से 10 तक गिनती सीखेंगे।","આ પાઠમાં તમે {T}માં 1 થી 10 સુધી ગણતાં શીખશો."],"w":[["one (1)","एक (1)","એક (1)"],["two (2)","दो (2)","બે (2)"],["three (3)","तीन (3)","ત્રણ (3)"],["four (4)","चार (4)","ચાર (4)"],["five (5)","पाँच (5)","પાંચ (5)"],["six (6)","छह (6)","છ (6)"],["seven (7)","सात (7)","સાત (7)"],["eight (8)","आठ (8)","આઠ (8)"],["nine (9)","नौ (9)","નવ (9)"],["ten (10)","दस (10)","દસ (10)"]],"s":[["I have two hands.","मेरे दो हाथ हैं।","મારે બે હાથ છે."],["There are seven days in a week.","एक हफ़्ते में सात दिन होते हैं।","એક અઠવાડિયામાં સાત દિવસ હોય છે."],["My brother is ten years old.","मेरा भाई दस साल का है।","મારો ભાઈ દસ વર્ષનો છે."]],"r":["I have five pencils and three books. My sister has two pens.","मेरे पास पाँच पेंसिल और तीन किताबें हैं। मेरी बहन के पास दो कलम हैं।","મારી પાસે પાંચ પેન્સિલ અને ત્રણ પુસ્તકો છે. મારી બહેન પાસે બે પેન છે."]},{"i":["In this lesson you learn to greet people, introduce yourself and say thank you in {T}.","इस पाठ में आप {T} में नमस्ते करना, अपना परिचय देना और धन्यवाद कहना सीखेंगे।","આ પાઠમાં તમે {T}માં નમસ્તે કરવું, પોતાનો પરિચય આપવો અને આભાર કહેવો શીખશો."],"w":[["hello","नमस्ते","નમસ્તે"],["good morning","सुप्रभात","સુપ્રભાત"],["good night","शुभ रात्रि","શુભ રાત્રિ"],["thank you","धन्यवाद","આભાર"],["please","कृपया","કૃપા કરીને"],["sorry","माफ़ कीजिए","માફ કરશો"],["goodbye","अलविदा","આવજો"],["yes","हाँ","હા"],["no","नहीं","ના"]],"s":[["My name is Riya.","मेरा नाम रिया है।","મારું નામ રિયા છે."],["How are you?","आप कैसे हैं?","તમે કેમ છો?"],["I am fine, thank you.","मैं ठीक हूँ, धन्यवाद।","હું મજામાં છું, આભાર."],["Nice to meet you.","आपसे मिलकर अच्छा लगा।","તમને મળીને આનંદ થયો."]],"r":["Hello! My name is Aman. I am ten years old. Nice to meet you.","नमस्ते! मेरा नाम अमन है। मैं दस साल का हूँ। आपसे मिलकर अच्छा लगा।","નમસ્તે! મારું નામ અમન છે. હું દસ વર્ષનો છું. તમને મળીને આનંદ થયો."]},{"i":["In this lesson you learn {T} words for family members and people around you.","इस पाठ में आप परिवार और आसपास के लोगों के लिए {T} शब्द सीखेंगे।","આ પાઠમાં તમે પરિવાર અને આસપાસના લોકો માટેના {T} શબ્દો શીખશો."],"w":[["mother","माँ","મમ્મી"],["father","पिता","પપ્પા"],["brother","भाई","ભાઈ"],["sister","बहन","બહેન"],["grandfather","दादा / नाना","દાદા / નાના"],["grandmother","दादी / नानी","દાદી / નાની"],["friend","दोस्त","મિત્ર"],["teacher","शिक्षक","શિક્ષક"],["family","परिवार","પરિવાર"]],"s":[["This is my mother.","यह मेरी माँ हैं।","આ મારી મમ્મી છે."],["I love my family.","मैं अपने परिवार से प्यार करता हूँ।","હું મારા પરિવારને પ્રેમ કરું છું."],["My sister is a doctor.","मेरी बहन डॉक्टर है।","મારી બહેન ડૉક્ટર છે."]],"r":["There are five people in my family. My father is a farmer. My mother is a teacher.","मेरे परिवार में पाँच लोग हैं। मेरे पिता किसान हैं। मेरी माँ शिक्षिका हैं।","મારા પરિવારમાં પાંચ લોકો છે. મારા પપ્પા ખેડૂત છે. મારી મમ્મી શિક્ષિકા છે."]},{"i":["In this lesson you learn everyday {T} words for home and school.","इस पाठ में आप घर और स्कूल के रोज़ के {T} शब्द सीखेंगे।","આ પાઠમાં તમે ઘર અને શાળાના રોજના {T} શબ્દો શીખશો."],"w":[["house","घर","ઘર"],["room","कमरा","ઓરડો"],["door","दरवाज़ा","બારણું"],["window","खिड़की","બારી"],["chair","कुर्सी","ખુરશી"],["table","मेज़","ટેબલ"],["book","किताब","પુસ્તક"],["bag","बस्ता","દફતર"],["school","विद्यालय","શાળા"],["water","पानी","પાણી"]],"s":[["My bag is on the table.","मेरा बस्ता मेज़ पर है।","મારું દફતર ટેબલ પર છે."],["Please open the door.","कृपया दरवाज़ा खोलिए।","કૃપા કરીને બારણું ખોલો."],["I go to school every day.","मैं रोज़ स्कूल जाता हूँ।","હું રોજ શાળાએ જાઉં છું."]],"r":["My house has three rooms. My room has a table and a chair.","मेरे घर में तीन कमरे हैं। मेरे कमरे में एक मेज़ और एक कुर्सी है।","મારા ઘરમાં ત્રણ ઓરડા છે. મારા ઓરડામાં એક ટેબલ અને એક ખુરશી છે."]},{"i":["In this lesson you learn {T} words for colours and food.","इस पाठ में आप रंगों और खाने के {T} शब्द सीखेंगे।","આ પાઠમાં તમે રંગો અને ખોરાકના {T} શબ્દો શીખશો."],"w":[["red","लाल","લાલ"],["blue","नीला","વાદળી"],["green","हरा","લીલો"],["white","सफ़ेद","સફેદ"],["black","काला","કાળો"],["milk","दूध","દૂધ"],["rice","चावल","ભાત / ચોખા"],["bread","रोटी / ब्रेड","રોટલી / બ્રેડ"],["fruit","फल","ફળ"],["vegetables","सब्ज़ियाँ","શાકભાજી"]],"s":[["The sky is blue.","आसमान नीला है।","આકાશ વાદળી છે."],["I drink milk every morning.","मैं हर सुबह दूध पीता हूँ।","હું દરરોજ સવારે દૂધ પીઉં છું."],["Leaves are green.","पत्तियाँ हरी होती हैं।","પાંદડાં લીલાં હોય છે."]],"r":["I eat rice and vegetables. My favourite fruit is the mango.","मैं चावल और सब्ज़ियाँ खाता हूँ। मेरा पसंदीदा फल आम है।","હું ભાત અને શાકભાજી ખાઉં છું. મારું મનપસંદ ફળ કેરી છે."]},{"i":["In this lesson you learn the words for I, you, he, she, we and they, and make short {T} sentences.","इस पाठ में आप मैं, तुम, वह, हम, वे के {T} शब्द और छोटे वाक्य सीखेंगे।","આ પાઠમાં તમે હું, તું, તે, અમે, તેઓ માટેના {T} શબ્દો અને નાનાં વાક્યો શીખશો."],"w":[["I","मैं","હું"],["you","तुम / आप","તું / તમે"],["he","वह (लड़का)","તે (છોકરો)"],["she","वह (लड़की)","તે (છોકરી)"],["we","हम","અમે"],["they","वे","તેઓ"]],"s":[["I am a student.","मैं एक विद्यार्थी हूँ।","હું એક વિદ્યાર્થી છું."],["She is my friend.","वह मेरी दोस्त है।","તે મારી મિત્ર છે."],["We are happy.","हम ख़ुश हैं।","અમે ખુશ છીએ."],["It is a big dog.","यह एक बड़ा कुत्ता है।","તે એક મોટો કૂતરો છે."]],"r":["I am Meera. I am a student. My friend is Ravi. He is tall.","मैं मीरा हूँ। मैं एक विद्यार्थी हूँ। मेरा दोस्त रवि है। वह लंबा है।","હું મીરા છું. હું એક વિદ્યાર્થી છું. મારો મિત્ર રવિ છે. તે ઊંચો છે."]}];
const LLB_CON_S=[{"i":["Present tense: say what you do every day in {T}.","वर्तमान काल: {T} में बताइए कि आप रोज़ क्या करते हैं।","વર્તમાન કાળ: {T}માં કહો કે તમે રોજ શું કરો છો."],"w":[["to eat","खाना","ખાવું"],["to drink","पीना","પીવું"],["to go","जाना","જવું"],["to read","पढ़ना","વાંચવું"],["to write","लिखना","લખવું"],["to play","खेलना","રમવું"]],"s":[["I eat rice every day.","मैं रोज़ चावल खाता हूँ।","હું રોજ ભાત ખાઉં છું."],["She reads a book.","वह एक किताब पढ़ती है।","તે એક પુસ્તક વાંચે છે."],["We play in the park.","हम पार्क में खेलते हैं।","અમે બગીચામાં રમીએ છીએ."],["They go to school.","वे स्कूल जाते हैं।","તેઓ શાળાએ જાય છે."]],"r":["Every morning I drink milk. Then I go to school. In the evening I play with my friends.","हर सुबह मैं दूध पीता हूँ। फिर मैं स्कूल जाता हूँ। शाम को मैं अपने दोस्तों के साथ खेलता हूँ।","દરરોજ સવારે હું દૂધ પીઉં છું. પછી હું શાળાએ જાઉં છું. સાંજે હું મારા મિત્રો સાથે રમું છું."]},{"i":["Past tense: say what you did yesterday in {T}.","भूतकाल: {T} में बताइए कि आपने कल क्या किया।","ભૂતકાળ: {T}માં કહો કે તમે ગઈકાલે શું કર્યું."],"w":[["yesterday","कल (बीता हुआ)","ગઈકાલે"],["I ate","मैंने खाया","મેં ખાધું"],["I went","मैं गया","હું ગયો"],["I saw","मैंने देखा","મેં જોયું"],["I played","मैं खेला","હું રમ્યો"],["I wrote","मैंने लिखा","મેં લખ્યું"]],"s":[["Yesterday I went to the market.","कल मैं बाज़ार गया।","ગઈકાલે હું બજારમાં ગયો."],["I ate an apple.","मैंने एक सेब खाया।","મેં એક સફરજન ખાધું."],["We saw a big elephant.","हमने एक बड़ा हाथी देखा।","અમે એક મોટો હાથી જોયો."],["She wrote a letter.","उसने एक चिट्ठी लिखी।","તેણે એક પત્ર લખ્યો."]],"r":["Yesterday was Sunday. I went to the park with my family. We played and ate ice cream.","कल रविवार था। मैं अपने परिवार के साथ पार्क गया। हमने खेला और आइसक्रीम खाई।","ગઈકાલે રવિવાર હતો. હું મારા પરિવાર સાથે બગીચામાં ગયો. અમે રમ્યા અને આઇસક્રીમ ખાધો."]},{"i":["Future tense: say what you will do tomorrow in {T}.","भविष्य काल: {T} में बताइए कि आप कल क्या करेंगे।","ભવિષ્ય કાળ: {T}માં કહો કે તમે આવતીકાલે શું કરશો."],"w":[["tomorrow","कल (आने वाला)","આવતીકાલે"],["I will go","मैं जाऊँगा","હું જઈશ"],["I will eat","मैं खाऊँगा","હું ખાઈશ"],["I will read","मैं पढ़ूँगा","હું વાંચીશ"],["I will play","मैं खेलूँगा","હું રમીશ"],["next week","अगले हफ़्ते","આવતા અઠવાડિયે"]],"s":[["Tomorrow I will go to Delhi.","कल मैं दिल्ली जाऊँगा।","આવતીકાલે હું દિલ્હી જઈશ."],["We will play cricket.","हम क्रिकेट खेलेंगे।","અમે ક્રિકેટ રમીશું."],["She will read a new book.","वह एक नई किताब पढ़ेगी।","તે એક નવું પુસ્તક વાંચશે."],["It will rain tomorrow.","कल बारिश होगी।","આવતીકાલે વરસાદ પડશે."]],"r":["Tomorrow is a holiday. I will wake up late. In the afternoon I will visit my grandmother.","कल छुट्टी है। मैं देर से उठूँगा। दोपहर में मैं अपनी दादी से मिलने जाऊँगा।","આવતીકાલે રજા છે. હું મોડો ઊઠીશ. બપોરે હું મારાં દાદીને મળવા જઈશ."]},{"i":["One and many: learn how {T} shows \"a\", \"the\" and plurals.","एक और अनेक: सीखिए कि {T} में \"एक\", \"वह\" और बहुवचन कैसे बनते हैं।","એક અને અનેક: શીખો કે {T}માં \"એક\", \"તે\" અને બહુવચન કેવી રીતે બને છે."],"w":[["a boy","एक लड़का","એક છોકરો"],["boys","लड़के","છોકરાઓ"],["a girl","एक लड़की","એક છોકરી"],["girls","लड़कियाँ","છોકરીઓ"],["a book","एक किताब","એક પુસ્તક"],["books","किताबें","પુસ્તકો"]],"s":[["The boy is tall.","लड़का लंबा है।","છોકરો ઊંચો છે."],["The girls are happy.","लड़कियाँ ख़ुश हैं।","છોકરીઓ ખુશ છે."],["I have two books.","मेरे पास दो किताबें हैं।","મારી પાસે બે પુસ્તકો છે."],["The house is new.","घर नया है।","ઘર નવું છે."]],"r":["There are three boys and two girls in the garden. The boys are playing. The girls are reading books.","बगीचे में तीन लड़के और दो लड़कियाँ हैं। लड़के खेल रहे हैं। लड़कियाँ किताबें पढ़ रही हैं।","બગીચામાં ત્રણ છોકરા અને બે છોકરીઓ છે. છોકરાઓ રમી રહ્યા છે. છોકરીઓ પુસ્તકો વાંચી રહી છે."]},{"i":["Places: learn in, on, under and near in {T}.","स्थान: {T} में अंदर, ऊपर, नीचे और पास कहना सीखिए।","સ્થાન: {T}માં અંદર, ઉપર, નીચે અને પાસે કહેતાં શીખો."],"w":[["in","में / अंदर","માં / અંદર"],["on","पर / ऊपर","પર / ઉપર"],["under","नीचे","નીચે"],["near","पास","પાસે"],["park","पार्क","બગીચો"],["market","बाज़ार","બજાર"]],"s":[["The cat is under the table.","बिल्ली मेज़ के नीचे है।","બિલાડી ટેબલ નીચે છે."],["The book is on the chair.","किताब कुर्सी पर है।","પુસ્તક ખુરશી પર છે."],["My house is near the school.","मेरा घर स्कूल के पास है।","મારું ઘર શાળા પાસે છે."],["The children are in the park.","बच्चे पार्क में हैं।","બાળકો બગીચામાં છે."]],"r":["My school is near a big park. There is a library in my school. The books are on the shelves.","मेरा स्कूल एक बड़े पार्क के पास है। मेरे स्कूल में एक पुस्तकालय है। किताबें अलमारियों पर हैं।","મારી શાળા એક મોટા બગીચા પાસે છે. મારી શાળામાં એક પુસ્તકાલય છે. પુસ્તકો છાજલીઓ પર છે."]},{"i":["Shopping and money: buy things and ask prices in {T}.","ख़रीदारी और पैसे: {T} में चीज़ें ख़रीदना और दाम पूछना सीखिए।","ખરીદી અને પૈસા: {T}માં વસ્તુઓ ખરીદતાં અને ભાવ પૂછતાં શીખો."],"w":[["money","पैसे","પૈસા"],["shop","दुकान","દુકાન"],["price","दाम","ભાવ"],["cheap","सस्ता","સસ્તું"],["expensive","महँगा","મોંઘું"],["to buy","ख़रीदना","ખરીદવું"]],"s":[["How much is this?","यह कितने का है?","આ કેટલાનું છે?"],["This shirt is expensive.","यह कमीज़ महँगी है।","આ શર્ટ મોંઘું છે."],["I want two kilos of apples.","मुझे दो किलो सेब चाहिए।","મારે બે કિલો સફરજન જોઈએ છે."],["Here is the money.","यह लीजिए पैसे।","આ લો પૈસા."]],"r":["Today I went to a shop with my mother. We bought rice, milk and fruit. The fruit was cheap.","आज मैं अपनी माँ के साथ एक दुकान गया। हमने चावल, दूध और फल ख़रीदे। फल सस्ते थे।","આજે હું મારી મમ્મી સાથે એક દુકાને ગયો. અમે ચોખા, દૂધ અને ફળ ખરીદ્યાં. ફળ સસ્તાં હતાં."]},{"i":["Travel and directions: ask the way and buy a ticket in {T}.","यात्रा और रास्ता: {T} में रास्ता पूछना और टिकट लेना सीखिए।","મુસાફરી અને રસ્તો: {T}માં રસ્તો પૂછતાં અને ટિકિટ લેતાં શીખો."],"w":[["left","बाएँ","ડાબે"],["right","दाएँ","જમણે"],["straight","सीधे","સીધા"],["station","स्टेशन","સ્ટેશન"],["bus","बस","બસ"],["ticket","टिकट","ટિકિટ"]],"s":[["Where is the station?","स्टेशन कहाँ है?","સ્ટેશન ક્યાં છે?"],["Turn left.","बाएँ मुड़िए।","ડાબે વળો."],["Go straight ahead.","सीधे आगे जाइए।","સીધા આગળ જાઓ."],["One ticket, please.","एक टिकट, कृपया।","એક ટિકિટ, કૃપા કરીને."]],"r":["I am going to Mumbai by train. The station is near my house. I buy a ticket and wait for the train.","मैं ट्रेन से मुंबई जा रहा हूँ। स्टेशन मेरे घर के पास है। मैं टिकट लेता हूँ और ट्रेन का इंतज़ार करता हूँ।","હું ટ્રેનથી મુંબઈ જઈ રહ્યો છું. સ્ટેશન મારા ઘર પાસે છે. હું ટિકિટ લઉં છું અને ટ્રેનની રાહ જોઉં છું."]},{"i":["Reading: read a short passage in {T} and understand it.","पठन: {T} में एक छोटा अनुच्छेद पढ़िए और समझिए।","વાંચન: {T}માં એક નાનો ફકરો વાંચો અને સમજો."],"w":[["story","कहानी","વાર્તા"],["morning","सुबह","સવાર"],["garden","बगीचा","બગીચો"],["flower","फूल","ફૂલ"],["bird","चिड़िया","પક્ષી"],["river","नदी","નદી"]],"s":[["The bird is singing.","चिड़िया गा रही है।","પક્ષી ગાઈ રહ્યું છે."],["The flowers are beautiful.","फूल सुंदर हैं।","ફૂલો સુંદર છે."],["The river is long.","नदी लंबी है।","નદી લાંબી છે."],["I like this story.","मुझे यह कहानी पसंद है।","મને આ વાર્તા ગમે છે."]],"r":["Every morning my grandfather walks in the garden. He looks at the flowers and listens to the birds. Then he drinks tea.","हर सुबह मेरे दादाजी बगीचे में टहलते हैं। वे फूलों को देखते हैं और चिड़ियों को सुनते हैं। फिर वे चाय पीते हैं।","દરરોજ સવારે મારા દાદા બગીચામાં ચાલે છે. તેઓ ફૂલો જુએ છે અને પક્ષીઓને સાંભળે છે. પછી તેઓ ચા પીએ છે."]},{"i":["Writing: write short sentences and a small note in {T}.","लेखन: {T} में छोटे वाक्य और एक छोटा संदेश लिखिए।","લેખન: {T}માં નાનાં વાક્યો અને એક નાનો સંદેશ લખો."],"w":[["dear (in a letter)","प्रिय","પ્રિય"],["letter","चिट्ठी","પત્ર"],["today","आज","આજે"],["birthday","जन्मदिन","જન્મદિવસ"],["see you soon","जल्दी मिलते हैं","જલદી મળીએ"],["with love","प्यार सहित","પ્રેમ સાથે"]],"s":[["I am fine here.","मैं यहाँ ठीक हूँ।","હું અહીં મજામાં છું."],["Please come on Sunday.","कृपया रविवार को आइए।","કૃપા કરીને રવિવારે આવજો."],["Thank you for the gift.","उपहार के लिए धन्यवाद।","ભેટ માટે આભાર."],["See you soon.","जल्दी मिलते हैं।","જલદી મળીએ."]],"r":["Dear Riya, today is my birthday. Please come to my house at five o'clock. With love, Aman.","प्रिय रिया, आज मेरा जन्मदिन है। कृपया पाँच बजे मेरे घर आना। प्यार सहित, अमन।","પ્રિય રિયા, આજે મારો જન્મદિવસ છે. કૃપા કરીને પાંચ વાગ્યે મારા ઘરે આવજે. પ્રેમ સાથે, અમન."]}];
const LLB_CON_A=[{"i":["Giving opinions: say what you think, agree and disagree politely in {T}.","राय देना: {T} में अपनी राय बताना, सहमत और असहमत होना सीखिए।","અભિપ્રાય આપવો: {T}માં તમારો મત કહેતાં, સહમત અને અસહમત થતાં શીખો."],"w":[["in my opinion","मेरी राय में","મારા મતે"],["I think that","मुझे लगता है कि","મને લાગે છે કે"],["I agree","मैं सहमत हूँ","હું સહમત છું"],["I disagree","मैं असहमत हूँ","હું અસહમત છું"],["because","क्योंकि","કારણ કે"],["however","लेकिन / फिर भी","જોકે"]],"s":[["In my opinion, reading is very important.","मेरी राय में पढ़ना बहुत ज़रूरी है।","મારા મતે વાંચન ખૂબ જરૂરી છે."],["I think that this plan is good.","मुझे लगता है कि यह योजना अच्छी है।","મને લાગે છે કે આ યોજના સારી છે."],["I agree with you.","मैं आपसे सहमत हूँ।","હું તમારી સાથે સહમત છું."],["However, we need more time.","लेकिन हमें और समय चाहिए।","જોકે, અમને વધુ સમય જોઈએ છે."]],"r":["In my opinion, every child should learn a second language. It helps us understand other cultures. However, learning takes time and practice.","मेरी राय में हर बच्चे को एक दूसरी भाषा सीखनी चाहिए। इससे हमें दूसरी संस्कृतियों को समझने में मदद मिलती है। लेकिन सीखने में समय और अभ्यास लगता है।","મારા મતે દરેક બાળકે એક બીજી ભાષા શીખવી જોઈએ. તેનાથી આપણને બીજી સંસ્કૃતિઓ સમજવામાં મદદ મળે છે. જોકે, શીખવામાં સમય અને મહાવરો લાગે છે."]},{"i":["Everyday expressions: useful phrases people say every day in {T}.","रोज़ के मुहावरेदार वाक्यांश: {T} में लोग रोज़ जो वाक्यांश बोलते हैं, वे सीखिए।","રોજિંદા વાક્યપ્રયોગો: {T}માં લોકો રોજ બોલે છે તે ઉપયોગી શબ્દસમૂહો શીખો."],"w":[["good luck","शुभकामनाएँ","શુભેચ્છા"],["congratulations","बधाई हो","અભિનંદન"],["take care","अपना ध्यान रखना","ધ્યાન રાખજો"],["no problem","कोई बात नहीं","કોઈ વાંધો નહીં"],["of course","बिल्कुल","ચોક્કસ"],["it depends","यह इस पर निर्भर है","તે આધાર રાખે છે"]],"s":[["Good luck with your exam!","तुम्हारी परीक्षा के लिए शुभकामनाएँ!","તારી પરીક્ષા માટે શુભેચ્છા!"],["Congratulations on your success!","तुम्हारी सफलता पर बधाई हो!","તારી સફળતા માટે અભિનંદન!"],["Take care of yourself.","अपना ध्यान रखना।","તારું ધ્યાન રાખજે."],["It depends on the weather.","यह मौसम पर निर्भर है।","તે હવામાન પર આધાર રાખે છે."]],"r":["My friend passed her exam with good marks. I said, \"Congratulations!\" She smiled and said, \"Thank you. Good luck with your exam too.\"","मेरी दोस्त अच्छे अंकों से परीक्षा में पास हुई। मैंने कहा, \"बधाई हो!\" वह मुस्कुराई और बोली, \"धन्यवाद। तुम्हारी परीक्षा के लिए भी शुभकामनाएँ।\"","મારી મિત્ર સારા ગુણ સાથે પરીક્ષામાં પાસ થઈ. મેં કહ્યું, \"અભિનંદન!\" તે હસી અને બોલી, \"આભાર. તારી પરીક્ષા માટે પણ શુભેચ્છા.\""]},{"i":["Formal letters and emails: write polite, formal messages in {T}.","औपचारिक पत्र और ईमेल: {T} में विनम्र औपचारिक संदेश लिखना सीखिए।","ઔપચારિક પત્ર અને ઇમેઇલ: {T}માં નમ્ર ઔપચારિક સંદેશ લખતાં શીખો."],"w":[["Dear Sir or Madam","आदरणीय महोदय / महोदया","માનનીય સાહેબ / મેડમ"],["request","निवेदन","વિનંતી"],["application","आवेदन","અરજી"],["regarding","के संबंध में","ના સંદર્ભમાં"],["attached","संलग्न","સામેલ / જોડેલું"],["Yours faithfully","भवदीय","આપનો વિશ્વાસુ"]],"s":[["I am writing to request two days of leave.","मैं दो दिन की छुट्टी के लिए निवेदन करने हेतु लिख रहा हूँ।","હું બે દિવસની રજાની વિનંતી કરવા માટે લખી રહ્યો છું."],["Please find my application attached.","कृपया मेरा आवेदन संलग्न पाएँ।","કૃપા કરીને મારી અરજી સામેલ જુઓ."],["I look forward to your reply.","मुझे आपके उत्तर की प्रतीक्षा रहेगी।","મને આપના જવાબની રાહ રહેશે."],["Thank you for your time.","आपके समय के लिए धन्यवाद।","આપના સમય માટે આભાર."]],"r":["Dear Sir or Madam, I am writing regarding the science competition. I would like to register my name. Please find my form attached. Yours faithfully, Riya Shah.","आदरणीय महोदय/महोदया, मैं विज्ञान प्रतियोगिता के संबंध में लिख रही हूँ। मैं अपना नाम दर्ज कराना चाहती हूँ। कृपया मेरा फ़ॉर्म संलग्न पाएँ। भवदीया, रिया शाह।","માનનીય સાહેબ/મેડમ, હું વિજ્ઞાન સ્પર્ધાના સંદર્ભમાં લખી રહી છું. હું મારું નામ નોંધાવવા માંગું છું. કૃપા કરીને મારું ફોર્મ સામેલ જુઓ. આપની વિશ્વાસુ, રિયા શાહ."]},{"i":["Essay writing: connect ideas with words like first, for example and therefore in {T}.","निबंध लेखन: {T} में पहला, उदाहरण के लिए, इसलिए जैसे शब्दों से विचार जोड़ना सीखिए।","નિબંધ લેખન: {T}માં પહેલું, ઉદાહરણ તરીકે, તેથી જેવા શબ્દોથી વિચારો જોડતાં શીખો."],"w":[["introduction","प्रस्तावना","પ્રસ્તાવના"],["conclusion","निष्कर्ष","ઉપસંહાર"],["first","पहला / सबसे पहले","પહેલું"],["moreover","इसके अलावा","વધુમાં"],["for example","उदाहरण के लिए","ઉદાહરણ તરીકે"],["therefore","इसलिए","તેથી"]],"s":[["Trees are very important for our planet.","पेड़ हमारी धरती के लिए बहुत ज़रूरी हैं।","વૃક્ષો આપણી પૃથ્વી માટે ખૂબ જરૂરી છે."],["First, they give us oxygen.","सबसे पहले, वे हमें ऑक्सीजन देते हैं।","પહેલું, તેઓ આપણને ઓક્સિજન આપે છે."],["For example, a big tree gives shade to many people.","उदाहरण के लिए, एक बड़ा पेड़ कई लोगों को छाया देता है।","ઉદાહરણ તરીકે, એક મોટું વૃક્ષ ઘણા લોકોને છાંયો આપે છે."],["In conclusion, we must protect trees.","अंत में, हमें पेड़ों की रक्षा करनी चाहिए।","અંતમાં, આપણે વૃક્ષોનું રક્ષણ કરવું જોઈએ."]],"r":["Water is precious. We use water for drinking, cooking and farming. However, many people do not have clean water. Therefore, we must save every drop.","पानी अनमोल है। हम पीने, खाना पकाने और खेती के लिए पानी का उपयोग करते हैं। लेकिन बहुत से लोगों के पास साफ़ पानी नहीं है। इसलिए हमें हर बूँद बचानी चाहिए।","પાણી અમૂલ્ય છે. આપણે પીવા, રસોઈ અને ખેતી માટે પાણીનો ઉપયોગ કરીએ છીએ. જોકે, ઘણા લોકો પાસે સ્વચ્છ પાણી નથી. તેથી આપણે દરેક ટીપું બચાવવું જોઈએ."]},{"i":["Interviews: introduce yourself and answer questions for a job or college interview in {T}.","साक्षात्कार: {T} में नौकरी या कॉलेज के इंटरव्यू में अपना परिचय देना और उत्तर देना सीखिए।","ઇન્ટરવ્યૂ: {T}માં નોકરી કે કૉલેજના ઇન્ટરવ્યૂમાં પરિચય આપતાં અને જવાબ આપતાં શીખો."],"w":[["interview","साक्षात्कार","ઇન્ટરવ્યૂ / મુલાકાત"],["experience","अनुभव","અનુભવ"],["strength","ख़ूबी / ताक़त","ખૂબી / શક્તિ"],["goal","लक्ष्य","ધ્યેય"],["skills","कौशल","કૌશલ્ય"],["team","टीम","ટીમ"]],"s":[["Tell me about yourself.","अपने बारे में बताइए।","તમારા વિશે જણાવો."],["My strength is hard work.","मेरी ख़ूबी कड़ी मेहनत है।","મારી ખૂબી સખત મહેનત છે."],["I enjoy working in a team.","मुझे टीम में काम करना अच्छा लगता है।","મને ટીમમાં કામ કરવું ગમે છે."],["My goal is to become an engineer.","मेरा लक्ष्य इंजीनियर बनना है।","મારું ધ્યેય એન્જિનિયર બનવાનું છે."]],"r":["Good morning. My name is Aman. I have just finished school. I am interested in science and computers. In the future I want to study engineering.","सुप्रभात। मेरा नाम अमन है। मैंने अभी-अभी स्कूल पूरा किया है। मेरी रुचि विज्ञान और कंप्यूटर में है। भविष्य में मैं इंजीनियरिंग पढ़ना चाहता हूँ।","સુપ્રભાત. મારું નામ અમન છે. મેં હમણાં જ શાળા પૂરી કરી છે. મને વિજ્ઞાન અને કમ્પ્યુટરમાં રસ છે. ભવિષ્યમાં હું એન્જિનિયરિંગ ભણવા માંગું છું."]},{"i":["Reading comprehension: read a short biography in {T} and understand the main ideas.","पठन बोध: {T} में एक छोटी जीवनी पढ़िए और मुख्य बातें समझिए।","વાંચન સમજ: {T}માં એક નાનું જીવનચરિત્ર વાંચો અને મુખ્ય વાતો સમજો."],"w":[["scientist","वैज्ञानिक","વૈજ્ઞાનિક"],["discovery","खोज","શોધ"],["famous","प्रसिद्ध","પ્રખ્યાત"],["world","दुनिया","દુનિયા"],["prize","पुरस्कार","ઇનામ / પુરસ્કાર"],["life","जीवन","જીવન"]],"s":[["She was a famous scientist.","वह एक प्रसिद्ध वैज्ञानिक थीं।","તેઓ એક પ્રખ્યાત વૈજ્ઞાનિક હતાં."],["This discovery changed the world.","इस खोज ने दुनिया बदल दी।","આ શોધે દુનિયા બદલી નાખી."],["He worked very hard every day.","वह हर दिन बहुत मेहनत करते थे।","તેઓ દરરોજ ખૂબ મહેનત કરતા હતા."],["Many people read about her life.","बहुत से लोग उनके जीवन के बारे में पढ़ते हैं।","ઘણા લોકો તેમના જીવન વિશે વાંચે છે."]],"r":["Marie Curie was a famous scientist. She studied radioactivity and won two Nobel Prizes. People around the world still remember her work.","मैरी क्यूरी एक प्रसिद्ध वैज्ञानिक थीं। उन्होंने रेडियोधर्मिता का अध्ययन किया और दो नोबेल पुरस्कार जीते। दुनिया भर के लोग आज भी उनके काम को याद करते हैं।","મેરી ક્યુરી એક પ્રખ્યાત વૈજ્ઞાનિક હતાં. તેમણે રેડિયોએક્ટિવિટીનો અભ્યાસ કર્યો અને બે નોબેલ પુરસ્કાર જીત્યા. દુનિયાભરના લોકો આજે પણ તેમના કામને યાદ કરે છે."]},{"i":["Debate and discussion: compare two sides of a topic in {T}.","वाद-विवाद और चर्चा: {T} में किसी विषय के दोनों पक्ष रखना सीखिए।","વાદવિવાદ અને ચર્ચા: {T}માં કોઈ વિષયની બંને બાજુ રજૂ કરતાં શીખો."],"w":[["advantage","लाभ","ફાયદો"],["disadvantage","हानि / नुकसान","ગેરફાયદો"],["on the one hand","एक ओर","એક તરફ"],["on the other hand","दूसरी ओर","બીજી તરફ"],["I strongly believe","मेरा दृढ़ विश्वास है","મારું દૃઢપણે માનવું છે"],["What do you think?","आप क्या सोचते हैं?","તમે શું વિચારો છો?"]],"s":[["Mobile phones have many advantages.","मोबाइल फ़ोन के कई लाभ हैं।","મોબાઇલ ફોનના ઘણા ફાયદા છે."],["On the other hand, they can waste our time.","दूसरी ओर, वे हमारा समय बर्बाद कर सकते हैं।","બીજી તરફ, તે આપણો સમય બગાડી શકે છે."],["I strongly believe that students need sports.","मेरा दृढ़ विश्वास है कि विद्यार्थियों को खेल की ज़रूरत है।","મારું દૃઢપણે માનવું છે કે વિદ્યાર્થીઓને રમતગમતની જરૂર છે."],["What do you think?","आप क्या सोचते हैं?","તમે શું વિચારો છો?"]],"r":["Some people say that homework is necessary. On the one hand, it helps students practise. On the other hand, too much homework causes stress. I believe a balance is best.","कुछ लोग कहते हैं कि गृहकार्य ज़रूरी है। एक ओर, इससे विद्यार्थियों को अभ्यास मिलता है। दूसरी ओर, बहुत ज़्यादा गृहकार्य से तनाव होता है। मेरा मानना है कि संतुलन सबसे अच्छा है।","કેટલાક લોકો કહે છે કે ગૃહકાર્ય જરૂરી છે. એક તરફ, તેનાથી વિદ્યાર્થીઓને મહાવરો મળે છે. બીજી તરફ, વધુ પડતું ગૃહકાર્ય તણાવ લાવે છે. મારું માનવું છે કે સંતુલન શ્રેષ્ઠ છે."]},{"i":["Real-world reading: understand news, notices and announcements in {T}.","असल ज़िंदगी का पठन: {T} में ख़बरें, सूचनाएँ और घोषणाएँ समझिए।","વાસ્તવિક વાંચન: {T}માં સમાચાર, સૂચના અને જાહેરાતો સમજો."],"w":[["news","समाचार","સમાચાર"],["notice","सूचना","સૂચના"],["announcement","घोषणा","જાહેરાત"],["closed","बंद","બંધ"],["weather forecast","मौसम का पूर्वानुमान","હવામાનની આગાહી"],["exam","परीक्षा","પરીક્ષા"]],"s":[["The school will be closed on Monday.","स्कूल सोमवार को बंद रहेगा।","શાળા સોમવારે બંધ રહેશે."],["Heavy rain is expected tomorrow.","कल भारी बारिश की संभावना है।","આવતીકાલે ભારે વરસાદની શક્યતા છે."],["The exam starts at nine o'clock.","परीक्षा नौ बजे शुरू होगी।","પરીક્ષા નવ વાગ્યે શરૂ થશે."],["All students must bring their ID cards.","सभी विद्यार्थियों को अपना पहचान-पत्र लाना होगा।","બધા વિદ્યાર્થીઓએ પોતાનું ઓળખપત્ર લાવવું પડશે."]],"r":["Notice: The annual sports day will be held on 15 January. All students must come to school by 8 a.m. Parents are welcome.","सूचना: वार्षिक खेल दिवस 15 जनवरी को आयोजित किया जाएगा। सभी विद्यार्थियों को सुबह 8 बजे तक स्कूल आना होगा। अभिभावकों का स्वागत है।","સૂચના: વાર્ષિક રમતોત્સવ 15 જાન્યુઆરીએ યોજાશે. બધા વિદ્યાર્થીઓએ સવારે 8 વાગ્યા સુધીમાં શાળાએ આવવું પડશે. વાલીઓનું સ્વાગત છે."]}];
const LLB_NAMES={"gu":["Gujarati","गुजराती","ગુજરાતી"],"ur":["Urdu","उर्दू","ઉર્દૂ"],"mr":["Marathi","मराठी","મરાઠી"],"bn":["Bengali","बांग्ला","બંગાળી"],"ta":["Tamil","तमिल","તમિલ"],"te":["Telugu","तेलुगु","તેલુગુ"],"kn":["Kannada","कन्नड़","કન્નડ"],"ml":["Malayalam","मलयालम","મલયાલમ"],"pa":["Punjabi","पंजाबी","પંજાબી"],"or":["Odia","ओड़िया","ઓડિયા"],"as":["Assamese","असमिया","આસામી"],"sa":["Sanskrit","संस्कृत","સંસ્કૃત"],"fr":["French","फ़्रेंच","ફ્રેન્ચ"],"es":["Spanish","स्पैनिश","સ્પેનિશ"],"de":["German","जर्मन","જર્મન"],"ar":["Arabic","अरबी","અરબી"],"ja":["Japanese","जापानी","જાપાની"],"zh":["Chinese (Mandarin)","चीनी (मंदारिन)","ચીની (મેન્ડરિન)"],"ko":["Korean","कोरियाई","કોરિયન"],"ru":["Russian","रूसी","રશિયન"],"it":["Italian","इतालवी","ઇટાલિયન"],"pt":["Portuguese","पुर्तगाली","પોર્ટુગીઝ"]};
let LLB_TR;

/* ================= LANGUAGE COURSE BANK (written lessons from the Google Sheet "Language" tab) ================= */
let LLB=store.get('llb',{});const LLB_INFO={state:'idle'};
const LLB_PREVIEW=/llpreview/.test(location.search+location.hash);
Object.assign(LLUI.en,{bkMean:'What does “{W}” mean?',bkWrite:'Write in {T}:',bkOk:'Teacher verified lesson',bkDraft:'Preview – waiting for teacher check',bkSoon:'This course is being written',bkSoonD:'Lessons for this language are being prepared and checked by a teacher. They will appear here as soon as they are ready.',bkReady:'Course ready'});
Object.assign(LLUI.hi,{bkMean:'“{W}” का मतलब क्या है?',bkWrite:'{T} में लिखिए:',bkOk:'शिक्षक द्वारा जाँचा गया पाठ',bkDraft:'पूर्वावलोकन – शिक्षक की जाँच बाकी है',bkSoon:'यह कोर्स तैयार हो रहा है',bkSoonD:'इस भाषा के पाठ लिखे जा रहे हैं और शिक्षक उन्हें जाँच रहे हैं। तैयार होते ही यहाँ दिखेंगे।',bkReady:'कोर्स तैयार है'});
Object.assign(LLUI.gu,{bkMean:'“{W}” નો અર્થ શું છે?',bkWrite:'{T} માં લખો:',bkOk:'શિક્ષકે તપાસેલો પાઠ',bkDraft:'પૂર્વાવલોકન – શિક્ષકની તપાસ બાકી છે',bkSoon:'આ કોર્સ તૈયાર થઈ રહ્યો છે',bkSoonD:'આ ભાષાના પાઠ લખાઈ રહ્યા છે અને શિક્ષક તેને તપાસી રહ્યા છે. તૈયાર થતાં જ અહીં દેખાશે.',bkReady:'કોર્સ તૈયાર છે'});
Object.assign(LLUI.ur,{bkMean:'“{W}” کا مطلب کیا ہے؟',bkWrite:'{T} میں لکھیے:',bkOk:'استاد کا جانچا ہوا سبق',bkDraft:'پیش نظارہ – استاد کی جانچ باقی ہے',bkSoon:'یہ کورس تیار ہو رہا ہے',bkSoonD:'اس زبان کے اسباق لکھے جا رہے ہیں اور استاد انہیں جانچ رہے ہیں۔ تیار ہوتے ہی یہاں نظر آئیں گے۔',bkReady:'کورس تیار ہے'});
const llbT=(k,W)=>lt(k).replace('{W}',W||'');
/* Devanagari pronunciation → Gujarati script (parallel Unicode blocks) */
function llToGu(s){return String(s||'').replace(/\u0929/g,'न').replace(/\u0931/g,'र').replace(/\u0934/g,'ळ').replace(/\u093C/g,'').replace(/[ऀ-ॿ]/g,c=>{const n=c.charCodeAt(0);if(n===0x0964||n===0x0965)return c;return String.fromCharCode(n+0x180)})}
function llbParse(resp){const t=resp&&resp.table;if(!t)throw new Error('no table');const cols=t.cols.map(c=>String(c.label||'').trim().toLowerCase());
 const ix=n=>cols.findIndex(c=>c.startsWith(n));const C={show:ix('show'),rev:ix('reviewed'),lang:ix('language'),lvl:ix('level'),les:ix('lesson'),part:ix('part'),t:ix('text'),ph:ix('say it (hindi'),pl:ix('say it (english'),mh:ix('meaning (hindi'),me:ix('meaning (english'),mg:ix('meaning (gujarati'),th:ix('tip (hindi'),te:ix('tip (english'),tg:ix('tip (gujarati')};
 const val=(r,k)=>{const i=C[k];if(i<0||!r.c||!r.c[i])return '';const c=r.c[i];return String(c.f!=null?c.f:c.v!=null?c.v:'').trim()};
 const out={};let n=0;
 const rv={};(t.rows||[]).forEach(r=>{const show=val(r,'show').toLowerCase()==='yes';const part0=val(r,'part').toLowerCase();
  const ln=val(r,'lang').toLowerCase();const L=LL_LANGS.find(x=>x[2].toLowerCase()===ln||x[0]===ln||x[1].toLowerCase()===ln);if(!L)return;
  const lv=['basic','standard','advanced'].indexOf(val(r,'lvl').toLowerCase());
  if(part0==='review'){if(lv>=0)rv[L[0]+'|'+lv]={show,rev:val(r,'rev').toLowerCase()==='yes'};return}
  if(!show&&!LLB_PREVIEW)return;const i=parseInt(val(r,'les'),10)-1;if(lv<0||!(i>=0))return;
  const part=val(r,'part').toLowerCase();const o={t:val(r,'t'),ph:val(r,'ph'),pl:val(r,'pl'),mh:val(r,'mh'),me:val(r,'me'),mg:val(r,'mg'),th:val(r,'th'),te:val(r,'te'),tg:val(r,'tg')};
  const B=((out[L[0]]=out[L[0]]||{})[lv]=out[L[0]][lv]||{});const X=B[i]=B[i]||{rev:true,pub:true,intro:null,letters:[],words:[],sentences:[],reading:null};
  if(val(r,'rev').toLowerCase()!=='yes')X.rev=false;if(!show)X.pub=false;n++;
  if(part==='intro')X.intro=o;else if(part==='letters')X.letters=o.t.split(/\s+/).filter(Boolean);else if(part==='word')X.words.push(o);else if(part==='sentence')X.sentences.push(o);else if(part==='reading')X.reading=o});
 out._rv=rv;return {out,n}}
function llbLoad(manual){if(LLB_INFO.state==='loading'||typeof GSQ_ID==='undefined')return;LLB_INFO.state='loading';
 const cb='llbCb'+Date.now();const sc=document.createElement('script');let done=false;
 const finish=(ok,msg)=>{if(done)return;done=true;delete window[cb];sc.remove();LLB_INFO.state=ok?'ok':'error';LLB_INFO.err=msg||'';if(!ok&&manual)alert('Could not read the Language tab: '+msg);if(view==='langhub'||view==='admin')render()};
 window[cb]=resp=>{try{if(resp.status==='error')throw new Error((resp.errors&&resp.errors[0]&&resp.errors[0].detailed_message)||'sheet error');const {out,n}=llbParse(resp);LLB=out;if(!LLB_PREVIEW)store.set('llb',out);llbMerge();LLB_INFO.n=n;LLB_INFO.at=Date.now();finish(true);if(manual)alert('Synced '+n+' language rows.')}catch(e){finish(false,e.message)}};
 sc.onerror=()=>finish(false,'network error');setTimeout(()=>finish(false,'timed out'),15000);
 sc.src='https://docs.google.com/spreadsheets/d/'+GSQ_ID+'/gviz/tq?headers=1&sheet=Language&tqx=responseHandler:'+cb;document.head.appendChild(sc)}
addEventListener('load',()=>setTimeout(()=>llbLoad(false),1500),{once:true});
/* built-in courses (langdata.js) merged with the sheet; sheet rows for a language replace its built-in lessons */
const LLB_OFF={bn:0x80,as:0x80,pa:0x100,gu:0x180,or:0x200,ta:0x280,te:0x300,kn:0x380,ml:0x400};
function llIndicToDeva(s,code){if(code==='mr'||code==='sa'||code==='hi')return s;const o=LLB_OFF[code];if(o===undefined)return '';
 const sp={'ৰ':'र','ৱ':'व','ൺ':'ण्','ൻ':'न्','ർ':'र्','ൽ':'ल्','ൾ':'ळ्','ൿ':'क्','ੰ':'ं','ੱ':''};
 return String(s||'').replace(/[ঀ-ൿ]/g,c=>{if(c in sp)return sp[c];const n=c.charCodeAt(0)-o;return n>=0x900&&n<=0x97F?String.fromCharCode(n):c})}
function llbBuiltin(){const B={};if(typeof LLB_TR==='undefined')return B;
 Object.keys(LLB_TR).forEach(code=>{const T=LLB_TR[code];const nm=LLB_NAMES[code];B[code]={};
  const mk=(p,m)=>({t:p[0],pl:p[1],ph:llIndicToDeva(p[0],code),me:m[0],mh:m[1],mg:m[2]});
  [[0,T.x,LLB_CON],[1,T.s,typeof LLB_CON_S!=='undefined'?LLB_CON_S:null],[2,T.a,typeof LLB_CON_A!=='undefined'?LLB_CON_A:null]].forEach(([L,X,CON])=>{if(!X||!CON||!X.length)return;const lv={};
   X.forEach((les,i)=>{const C=CON[i];const nw=C.w.length;
    lv[i]={rev:false,pub:true,builtin:1,intro:{me:C.i[0].replace('{T}',nm[0]),mh:C.i[1].replace('{T}',nm[1]),mg:C.i[2].replace('{T}',nm[2])},
     letters:L===0&&i<2&&T.l[i]?T.l[i]:[],words:les[0].slice(0,nw).map((p,k)=>mk(p,C.w[k])),sentences:les[0].slice(nw).map((p,k)=>mk(p,C.s[k])),
     reading:{t:les[1],me:C.r[0],mh:C.r[1],mg:C.r[2]}}});B[code][L]=lv})});return B}
let LLB_BI=llbBuiltin();let LLB_ALL={};
function llbMerge(){const A={};Object.keys(LLB_BI).forEach(c=>{A[c]={};Object.keys(LLB_BI[c]).forEach(lv=>{A[c][lv]={};Object.keys(LLB_BI[c][lv]).forEach(i=>{A[c][lv][i]=Object.assign({},LLB_BI[c][lv][i])})})});
 const rv=(LLB&&LLB._rv)||{};Object.keys(rv).forEach(k=>{const[c,lv]=k.split('|');if(A[c]&&A[c][lv])Object.values(A[c][lv]).forEach(X=>{X.rev=rv[k].rev;X.pub=rv[k].show||LLB_PREVIEW;if(!rv[k].show&&!LLB_PREVIEW)X.hide=1})});
 Object.keys(LLB||{}).forEach(c=>{if(c!=='_rv')A[c]=LLB[c]});
 Object.keys(A).forEach(c=>Object.keys(A[c]).forEach(lv=>Object.keys(A[c][lv]).forEach(i=>{if(A[c][lv][i].hide)delete A[c][lv][i]})));LLB_ALL=A;Object.keys(LLB_C).forEach(k=>delete LLB_C[k])}
const llBankHas=c=>!!(LLB_ALL[c]&&Object.keys(LLB_ALL[c]).some(lv=>Object.keys(LLB_ALL[c][lv]).length));
function llbPick(o,d,kind){const hi=['hi','mr','sa'].includes(d);
 if(kind==='m')return (d==='gu'?(o.mg||o.mh):hi?o.mh:o.me)||o.me||o.mh||'';
 if(kind==='tip')return (d==='gu'?(o.tg||o.th):hi?o.th:o.te)||'';
 if(kind==='p')return hi?(o.ph||o.pl):d==='gu'?(o.ph?llToGu(o.ph):o.pl):o.pl;return ''}
function llbBuild(s,lv,i){const X=LLB_ALL[s.tgt]&&LLB_ALL[s.tgt][lv]&&LLB_ALL[s.tgt][lv][i];if(!X||(!X.words.length&&!X.sentences.length))return null;const d=s.def;
 const it=o=>({t:o.t,p:llbPick(o,d,'p'),m:llbPick(o,d,'m'),note:llbPick(o,d,'tip')});
 const W=X.words.map(it),S=X.sentences.map(it),all=W.concat(S);const sh=llShuf;const pr=[];
 const mq=sh(W.length>=4?W:all).slice(0,3);mq.forEach(w=>{const others=sh(all.filter(x=>x.m!==w.m)).slice(0,3).map(x=>x.m);if(others.length<3)return;const o=sh([w.m,...others]);pr.push({type:'mcq',q:llbT('bkMean',w.t),o,a:o.indexOf(w.m),ex:w.t+' = '+w.m})});
 sh(S).slice(0,2).forEach(x=>{const toks=x.t.split(' ');if(toks.length<2)return;const c=toks.map((w,k)=>[w.replace(/[.,!?;:।॥？،؟。！]/g,''),k]).filter(([w])=>w.length>=3);if(!c.length)return;const [w,k]=c[Math.floor(Math.random()*c.length)];const q=toks.slice();q[k]=toks[k].replace(w,'___');pr.push({type:'fill',q:q.join(' '),a:w,ex:x.t+' = '+x.m})});
 sh(S.length>=2?S:all).slice(0,2).forEach(x=>pr.push({type:'translate',q:x.m,a:x.t,ex:x.m+' = '+x.t}));
 if(W.length>=4)pr.push({type:'match',pairs:sh(W).slice(0,4).map(x=>[x.t,x.m])});
 const ss=sh(S.length?S:W);if(ss[0])pr.push({type:'listen',a:ss[0].t,ex:lt('meaning')+': '+ss[0].m});if(ss[1]||ss[0])pr.push({type:'speak',a:(ss[1]||ss[0]).t,ex:lt('meaning')+': '+(ss[1]||ss[0]).m});
 const rd=X.reading||{t:'',mh:'',me:'',mg:''};const intro=X.intro?llbPick(X.intro,d,'m'):'';
 return {bank:1,rev:X.rev&&X.pub,pub:X.pub,intro,letters:X.letters,items:all,reading:{text:rd.t,meaning:llbPick(rd,d,'m')},
  write:S.slice(0,3).map(x=>({q:lt('bkWrite')+' “'+x.m+'”',a:x.t})),speak:S.slice(0,3).map(x=>x.t),practice:pr}}
const LLB_C={};llbMerge();
function llGetL(s,lv,i){if(llBankHas(s.tgt)){const k=llKey(s)+'|'+lv+'|'+i;if(!LLB_C[k])LLB_C[k]={L:llbBuild(s,lv,i)};if(LLB_C[k].L)return LLB_C[k].L}return store.get(llCK(s,lv,i),null)}
function llBadge(L){if(L.bank)return L.rev?`<span class="llok">✅ ${esc(lt('bkOk'))}</span>`:`📝 ${esc(lt('bkDraft'))}`;return L.ai?'🤖 '+esc(lt('draft')):'📝 Draft – needs teacher review'}
/* lesson view: friendly "being written" card instead of the AI warning */
{const _lv=LLV.lesson;LLV.lesson=s=>{const C=LL.cur;if(C&&!C.sample&&!llLesson()&&!LL.loading&&!llAIok())return `<button class="btn ghost sm" onclick="llGo('home')">← ${esc(lt('back'))}</button><div class="card llwarn"><h3>🛠️ ${esc(lt('bkSoon'))}</h3><p>${esc(lt('bkSoonD'))}</p></div>`;return _lv(s)}}
function llHomeNote(s){if(llBankHas(s.tgt))return `<p class="llnote llok">✅ ${esc(lt('bkReady'))}${LLB_PREVIEW?' · preview mode (drafts visible)':''}</p>`;
 if(LLC.ready&&!llAIok())return `<div class="card llwarn"><h3>🛠️ ${esc(lt('bkSoon'))}</h3><p>${esc(lt('bkSoonD'))}</p>${['hi','gu'].includes(s.def)&&s.tgt==='en'?`<button class="btn p" onclick="llOpenSample()">▶ ${esc(lt('sample'))}</button>`:''}</div>`;return !LLC.ready?`<p class="llnote">⏳ …</p>`:''}
document.head.insertAdjacentHTML('beforeend','<style>.llok{color:#15803d;font-weight:700}</style>');

/* ================= LIVE ROOMS OVER PUBLIC MQTT =================
   Live Quiz needs a shared "room" so the host and players can see each other.
   On claude.ai this came from the artifact runtime; on the public website we use
   free public MQTT brokers over secure WebSockets (no account, no server of our own).
   Same API as before: join(name) -> {presence, onPeers, peers, emit, on, leave}.
   Several brokers are used at once and messages are de-duplicated, so the room still
   works if one broker is down or blocked on a school network.
   Only the side that watches the room (the host, via onPeers) listens to everyone's presence;
   players only hear the host's broadcasts, so a 200-player room stays light. */
const MQ_BROKERS=window.MQ_BROKERS||[
  {url:'wss://broker.emqx.io:8084/mqtt'},
  {url:'wss://broker.hivemq.com:8884/mqtt'},
  {url:'wss://public.cloud.shiftr.io',user:'public',pass:'public'}];
const MQ_NS='saurabh-eduverse/v1/';
const mqEnc=new TextEncoder(),mqDec=new TextDecoder();
function mqStr(s){const b=mqEnc.encode(s);return [b.length>>8,b.length&255,...b]}
function mqLen(n){const o=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;o.push(d)}while(n>0);return o}
function mqPkt(type,flags,body){return new Uint8Array([(type<<4)|flags,...mqLen(body.length),...body])}
class MQConn{
  constructor(b,id,will,onMsg){this.b=b;this.id=id;this.will=will;this.onMsg=onMsg;this.subs=new Set();this.mid=1;this.up=false;this.dead=false;this.buf=new Uint8Array(0);this.open()}
  open(){if(this.dead)return;let ws;try{ws=new WebSocket(this.b.url,['mqtt'])}catch(e){return this.retry()}
    ws.binaryType='arraybuffer';this.ws=ws;
    ws.onopen=()=>{const flags=2|(this.will?4|32:0)|(this.b.user?128|64:0);
      let body=[...mqStr('MQTT'),4,flags,0,30,...mqStr(this.id+'-'+Math.random().toString(36).slice(2,6))];
      if(this.will)body.push(...mqStr(this.will[0]),...mqStr(this.will[1]));
      if(this.b.user)body.push(...mqStr(this.b.user),...mqStr(this.b.pass||''));
      ws.send(mqPkt(1,0,body))};
    ws.onmessage=e=>{const a=new Uint8Array(e.data);const m=new Uint8Array(this.buf.length+a.length);m.set(this.buf);m.set(a,this.buf.length);this.buf=m;this.parse()};
    ws.onclose=ws.onerror=()=>{if(this.ws!==ws)return;this.ws=null;const was=this.up;this.up=false;clearInterval(this.ping);if(was&&this.onDown)this.onDown();this.retry()}}
  retry(){if(this.dead)return;clearTimeout(this.rt);this.tries=(this.tries||0)+1;this.rt=setTimeout(()=>this.open(),Math.min(15000,1000*this.tries))}
  parse(){for(;;){const B=this.buf;if(B.length<2)return;let mul=1,len=0,i=1,d;do{if(i>=B.length)return;d=B[i++];len+=(d&127)*mul;mul*=128}while(d&128);
    if(B.length<i+len)return;const type=B[0]>>4,flags=B[0]&15,body=B.slice(i,i+len);this.buf=B.slice(i+len);
    if(type===2){if(body[1]===0){this.up=true;this.tries=0;this.ping=setInterval(()=>this.raw(mqPkt(12,0,[])),20000);
        this.subs.forEach(t=>this.sendSub(t));if(this.onUp)this.onUp()}else{this.dead=true;try{this.ws.close()}catch(e){}}}
    else if(type===3){const tl=(body[0]<<8)|body[1];const topic=mqDec.decode(body.slice(2,2+tl));let p=2+tl;if((flags>>1)&3)p+=2;
      const txt=mqDec.decode(body.slice(p));try{this.onMsg(topic,txt,!!(flags&1))}catch(e){}}}}
  raw(p){try{if(this.ws&&this.ws.readyState===1)this.ws.send(p)}catch(e){}}
  sendSub(t){const id=this.mid++&65535||1;this.raw(mqPkt(8,2,[id>>8,id&255,...mqStr(t),0]))}
  sub(t){this.subs.add(t);if(this.up)this.sendSub(t)}
  pub(t,txt,retain){if(!this.up)return false;this.raw(mqPkt(3,retain?1:0,[...mqStr(t),...mqEnc.encode(txt)]));return true}
  close(){this.dead=true;clearTimeout(this.rt);clearInterval(this.ping);if(this.up)this.raw(mqPkt(14,0,[]));try{this.ws&&this.ws.close()}catch(e){}}
}
const MQRoom={join(name){return new Promise((resolve,reject)=>{
  const me='p'+Math.random().toString(36).slice(2,10);const base=MQ_NS+String(name).replace(/[^\w-]/g,'')+'/';
  const pres={};const peers={};const seen=new Set();const hs={};const peerCbs=[];let myPres={};let done=false,alive=true;
  const notify=joined=>{const list=Object.keys(peers).map(id=>({peer:id,presence:peers[id],sameTab:id===me}));peerCbs.forEach(cb=>{try{cb({peers:list,joined:joined||[]})}catch(e){}})};
  const onMsg=(topic,txt)=>{if(!alive)return;const rest=topic.slice(base.length);
    if(rest.startsWith('p/')){const id=rest.slice(2);if(!txt){if(peers[id]){delete peers[id];notify()}return}
      let m;try{m=JSON.parse(txt)}catch(e){return}if(m.t&&Date.now()-m.t>6*3600e3)return;const isNew=!peers[id];
      if(isNew||JSON.stringify(peers[id])!==JSON.stringify(m.p)){peers[id]=m.p||{};notify(isNew?[id]:[])}}
    else if(rest==='e'){let m;try{m=JSON.parse(txt)}catch(e){return}if(!m.id||seen.has(m.id))return;seen.add(m.id);if(seen.size>500)seen.delete(seen.values().next().value);
      (hs[m.type]||[]).forEach(cb=>{try{cb({type:m.type,data:m.data,from:m.from,peer:m.from})}catch(e){}})}};
  const pubPres=()=>{const s=JSON.stringify({p:myPres,t:Date.now()});conns.forEach(c=>c.pub(base+'p/'+me,s,true))};
  const conns=MQ_BROKERS.map(b=>{const c=new MQConn(b,me,[base+'p/'+me,''],onMsg);c.sub(base+'e');
    c.onUp=()=>{pubPres();if(!done){done=true;resolve(room)}};return c});
  const room={
    presence(p){myPres=Object.assign({},myPres,p||{});peers[me]=myPres;pubPres();notify();return Promise.resolve()},
    onPeers(cb){if(!peerCbs.length)conns.forEach(c=>c.sub(base+'p/+'));peerCbs.push(cb);return ()=>{const i=peerCbs.indexOf(cb);if(i>=0)peerCbs.splice(i,1)}},
    peers(){return Object.keys(peers).map(id=>({peer:id,presence:peers[id],sameTab:id===me}))},
    emit(type,data){const m={id:me+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),type,data,from:me};const s=JSON.stringify(m);
      seen.add(m.id);const ok=conns.map(c=>c.pub(base+'e',s,false)).some(Boolean);return ok?Promise.resolve():Promise.reject({code:'offline'})},
    on(type,cb){(hs[type]=hs[type]||[]).push(cb);return ()=>{hs[type]=hs[type].filter(x=>x!==cb)}},
    leave(){alive=false;conns.forEach(c=>{c.pub(base+'p/'+me,'',true);setTimeout(()=>c.close(),150)});return Promise.resolve()},
    me};
  peers[me]=myPres;
  setTimeout(()=>{if(!done){done=true;conns.forEach(c=>c.close());reject({code:'no-connection'})}},12000)})}};

/* =====================================================================
   GAMES & MOTIVATION — ideas inspired by test-prep, language-learning
   and live-quiz platforms, built as Saurabh Eduverse's own features.
   1) Daily goal, streak, streak freeze, daily quests, badges
   2) Daily Quiz + deeper test analysis (time per question, accuracy, compare)
   3) Live Quiz: phones join with a PIN (live room) or one-screen team mode
   ===================================================================== */

/* ---------- 1. motivation engine ---------- */
const gUid=()=>{const u=db.user();return u?(u.email||u.phone||u.name||'user'):'guest'};
const gDay=d=>{d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function gS(){return store.get('g_'+gUid(),null)||{xp:0,goal:50,st:{n:0,best:0,last:'',fz:0},days:{},badges:{},tot:{q:0,c:0,quiz:0,perfect:0,daily:0,live:0,ll:0,llpass:0}}}
function gSave(g){const ks=Object.keys(g.days).sort();if(ks.length>60)ks.slice(0,ks.length-60).forEach(k=>delete g.days[k]);store.set('g_'+gUid(),g)}
function gToday(g){const k=gDay();return g.days[k]||(g.days[k]={xp:0,q:0,c:0,quiz:0,best:0,subj:[],ll:0,daily:0,dailyPct:null,live:0,claimed:[]})}
function gStreak(g){const t=gDay();if(g.st.last===t)return;const y=new Date();y.setDate(y.getDate()-1);const y2=new Date();y2.setDate(y2.getDate()-2);
 if(g.st.last===gDay(y))g.st.n++;else if(g.st.last===gDay(y2)&&g.st.fz>0){g.st.fz--;g.st.n++;gToast('🧊','Streak freeze used — your streak is safe!')}else g.st.n=1;
 g.st.last=t;g.st.best=Math.max(g.st.best,g.st.n);if(g.st.n>1&&g.st.n%7===0&&g.st.fz<2){g.st.fz++;gToast('🧊','You earned a streak freeze!')}}
const GQ=[
 {id:'q10',ic:'✍️',t:'Answer 10 questions',n:10,v:d=>d.q},
 {id:'q25',ic:'💪',t:'Answer 25 questions',n:25,v:d=>d.q},
 {id:'acc',ic:'🎯',t:'Score 80% or more in a quiz',n:1,v:d=>d.best>=80?1:0},
 {id:'xp',ic:'⚡',t:'Earn 60 XP today',n:60,v:d=>d.xp},
 {id:'sub2',ic:'📚',t:'Practise 2 different subjects',n:2,v:d=>d.subj.length},
 {id:'daily',ic:'🗓️',t:'Play the Daily Quiz',n:1,v:d=>d.daily},
 {id:'ll',ic:'🗣️',t:'Answer 5 language questions',n:5,v:d=>d.ll},
 {id:'live',ic:'🎮',t:'Play a Live Quiz',n:1,v:d=>d.live}];
function gHash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function gRng(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function gQuests(){const r=gRng(gHash('q'+gDay()));const rest=GQ.filter(q=>q.id!=='daily');const pick=[GQ.find(q=>q.id==='daily')];while(pick.length<3){const q=rest[Math.floor(r()*rest.length)];if(!pick.includes(q))pick.push(q)}return pick}
const GB=[
 ['first','🚀','First Step','Finish your first quiz',g=>g.tot.quiz>=1],
 ['goal','🏁','Goal Getter','Meet your daily XP goal',g=>Object.values(g.days).some(d=>d.xp>=g.goal)],
 ['s3','🔥','On Fire','Reach a 3-day streak',g=>g.st.best>=3],
 ['s7','🌋','Week Warrior','Reach a 7-day streak',g=>g.st.best>=7],
 ['s30','☄️','Unstoppable','Reach a 30-day streak',g=>g.st.best>=30],
 ['perfect','🎯','Sharp Shooter','Score 100% in a quiz of 5+ questions',g=>g.tot.perfect>=1],
 ['q50','✏️','Getting Going','Answer 50 questions',g=>g.tot.q>=50],
 ['q250','📘','Question Crusher','Answer 250 questions',g=>g.tot.q>=250],
 ['q1000','🏛️','Knowledge Tower','Answer 1,000 questions',g=>g.tot.q>=1000],
 ['daily7','🗓️','Daily Devotee','Play 7 Daily Quizzes',g=>g.tot.daily>=7],
 ['xp500','⭐','Rising Star','Earn 500 XP',g=>g.xp>=500],
 ['xp2000','🌟','Shining Star','Earn 2,000 XP',g=>g.xp>=2000],
 ['xp5000','💫','Superstar','Earn 5,000 XP',g=>g.xp>=5000],
 ['ll1','🗣️','New Voice','Complete a language lesson',g=>g.tot.ll>=1],
 ['llpass','🌍','Polyglot','Pass a language level test',g=>g.tot.llpass>=1],
 ['live','🎮','Game On','Play a Live Quiz',g=>g.tot.live>=1]];
/* award XP + record activity; returns what changed (for celebrations) */
function gAward(xp,ev){ev=ev||{};const g=gS();const d=gToday(g);gStreak(g);const goalBefore=d.xp>=g.goal;
 g.xp+=xp;d.xp+=xp;const T=g.tot;
 if(ev.q){d.q+=ev.q;T.q+=ev.q}if(ev.c){d.c+=ev.c;T.c+=ev.c}if(ev.quiz){d.quiz++;T.quiz++}if(ev.pct!=null)d.best=Math.max(d.best,ev.pct);
 (ev.subj||[]).forEach(s=>{if(s&&!d.subj.includes(s))d.subj.push(s)});if(ev.daily){d.daily=1;d.dailyPct=ev.pct;T.daily++}if(ev.perfect)T.perfect++;
 if(ev.ll){d.ll+=ev.ll}if(ev.lllesson)T.ll++;if(ev.llpass)T.llpass++;if(ev.live){d.live=1;T.live++}
 const qDone=[];gQuests().forEach(q=>{if(!d.claimed.includes(q.id)&&q.v(d)>=q.n){d.claimed.push(q.id);g.xp+=20;d.xp+=20;qDone.push(q)}});
 const nb=[];GB.forEach(b=>{if(!g.badges[b[0]]&&b[4](g)){g.badges[b[0]]=gDay();nb.push(b)}});
 gSave(g);
 if(!goalBefore&&d.xp>=g.goal)gToast('🏁','Daily goal reached! Brilliant work.');
 qDone.forEach(q=>gToast('🎁','Quest complete: '+q.t+' (+20 XP)'));nb.forEach(b=>gToast(b[1],'Badge unlocked: '+b[2]));
 return {xp,streak:g.st.n,quests:qDone,badges:nb}}
let _gtq=0;function gToast(ic,msg){const wait=_gtq*900;_gtq++;setTimeout(()=>{_gtq=Math.max(0,_gtq-1);gToastNow(ic,msg)},wait)}
function gToastNow(ic,msg){let box=document.getElementById('gtoasts');if(!box){box=document.createElement('div');box.id='gtoasts';box.setAttribute('aria-live','polite');document.body.appendChild(box)}
 const el=document.createElement('div');el.className='gtoast';const i=document.createElement('span');i.textContent=ic;const m=document.createElement('b');m.textContent=msg;el.append(i,m);box.appendChild(el);
 while(box.children.length>2)box.firstChild.remove();setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)},3000)}
function gSetGoal(n){const g=gS();g.goal=n;gSave(g);render()}

/* hook: language hub counts towards XP, quests and badges */
if(typeof llMark==='function'){const _m=llMark;llMark=function(ok,q){_m(ok,q);gAward(ok?10:0,{q:1,c:ok?1:0,ll:1})};
 const _f=llFinish;llFinish=function(){const R=LL.run;const before=JSON.stringify(llP(llS()));_f();const P=llP(llS());const was=JSON.parse(before);
  const ev={};if(R.mode==='lesson'&&R.cur&&!R.cur.sample&&was.done[R.cur.lv+'-'+R.cur.i]===undefined)ev.lllesson=1;if(R.mode==='test'&&R.pct>=70&&!was.pass[LL_LEVELS[R.lv].id])ev.llpass=1;
  if(ev.lllesson||ev.llpass)gAward(ev.lllesson?50:200,ev)}}

/* ---------- 2. daily quiz + deeper analysis ---------- */
function dailyItems(){const u=db.user();const goal=(u&&(u.cls||u.goal))||'';let p=db.qs().filter(q=>q.type!=='Picture');
 if(goal){const f=p.filter(q=>q.cls===goal);if(f.length>=5)p=f}
 const r=gRng(gHash('daily'+gDay()+goal));const a=p.slice().sort((x,y)=>x.id<y.id?-1:1);for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,10)}
function startDaily(){const it=dailyItems();if(!it.length){alert(t('noQ'));return}const d=new Date();startQuiz(it,'🗓️ Daily Quiz · '+d.toLocaleDateString('en-IN',{day:'numeric',month:'short'}),{keep:true,mins:0});quiz.daily=true}
/* time spent on each question */
const _gR=render;render=function(){if(view==='quiz'&&typeof quiz!=='undefined'&&quiz&&!quiz.done){const now=Date.now(),id=quiz.items[quiz.i].id;quiz.tq=quiz.tq||{};if(quiz._qid)quiz.tq[quiz._qid]=(quiz.tq[quiz._qid]||0)+(now-quiz._t);quiz._qid=id;quiz._t=now}
 _gR.apply(this,arguments);
 if(window.innerWidth<760){const b=document.getElementById('bnav');if(b){const lib=b.querySelector('button[onclick="go(\'library\')"]');if(lib){lib.remove();b.style.gridTemplateColumns=`repeat(${b.children.length},1fr)`}}}
 if(view!=='live'&&LQ.v==='host'&&LQ.tick)lqStop()};
const _gFin=finish;finish=function(){if(!quiz||quiz.done)return _gFin();
 if(quiz._qid){quiz.tq=quiz.tq||{};quiz.tq[quiz._qid]=(quiz.tq[quiz._qid]||0)+(Date.now()-quiz._t);quiz._qid=null}
 const it=quiz.items,ok=it.filter(q=>quiz.ans[q.id]===q.a).length,att=Object.keys(quiz.ans).length,pct=Math.round(100*ok/it.length);
 quiz.prev=db.attempts().filter(a=>a.label===quiz.label&&a.r&&a.r.length).map(a=>Math.round(100*a.r.filter(x=>x.ok).length/a.r.length));
 _gFin();const perfect=pct===100&&it.length>=5;
 quiz.gx=gAward(ok*10+(att?5:0)+(perfect?20:0),{q:att,c:ok,quiz:1,pct,subj:uniq(it.map(q=>q.subj)),daily:quiz.daily?1:0,perfect:perfect?1:0});render()};
const _gRes=V.result;V.result=()=>{const h=_gRes();const it=quiz.items,tq=quiz.tq||{};const att=it.filter(q=>q.id in quiz.ans),ok=it.filter(q=>quiz.ans[q.id]===q.a);
 const acc=att.length?Math.round(100*ok.length/att.length):0;const sec=q=>Math.round((tq[q.id]||0)/1000);const avg=a=>a.length?Math.round(a.reduce((s,q)=>s+sec(q),0)/a.length):0;
 const wrong=att.filter(q=>quiz.ans[q.id]!==q.a);const slow=it.map((q,n)=>({q,n,s:sec(q)})).sort((a,b)=>b.s-a.s).slice(0,3);const pct=Math.round(100*ok.length/it.length);
 const byCh={};it.forEach(q=>{byCh[q.chap]=byCh[q.chap]||[0,0];byCh[q.chap][1]++;if(quiz.ans[q.id]===q.a)byCh[q.chap][0]++});
 const strong=Object.entries(byCh).filter(([,[a,b]])=>a/b>=.75).map(([c])=>c),weak=Object.entries(byCh).filter(([,[a,b]])=>a/b<.5).map(([c])=>c);
 const prev=quiz.prev||[];const gx=quiz.gx;
 const extra=`${gx?`<div class="card gxbar"><span class="gxb">⭐ +${gx.xp} XP</span><span class="gxb f">🔥 ${gx.streak}-day streak</span>${gx.badges.map(b=>`<span class="gxb b">${b[1]} ${esc(b[2])}</span>`).join('')}${gx.quests.map(q=>`<span class="gxb q">🎁 ${esc(q.t)}</span>`).join('')}</div>`:''}
 <div class="card gan"><p class="eye">📊 Test analysis</p><div class="ganrow">
  <div class="gant" style="--c:#14B8A6"><b>${acc}%</b><small>Accuracy (correct ÷ attempted)</small></div>
  <div class="gant" style="--c:#2F8FE8"><b>${att.length}/${it.length}</b><small>Attempted</small></div>
  <div class="gant" style="--c:#16A34A"><b>${avg(ok)}s</b><small>Avg time · correct</small></div>
  <div class="gant" style="--c:#DC2626"><b>${avg(wrong)}s</b><small>Avg time · wrong</small></div></div>
  ${prev.length?`<div class="gcmp"><span>📈 This attempt <b>${pct}%</b></span><span>Last time <b>${prev[0]}%</b></span><span>Your best before <b>${Math.max(...prev)}%</b></span>${pct>Math.max(...prev)?'<span class="gnew">🎉 New personal best!</span>':''}</div>`:`<p class="dim small" style="margin-top:10px">First attempt at this test — retake it later to compare.</p>`}
  <div class="gslow"><p class="small"><b>⏳ Questions that took longest</b></p>${slow.map(x=>`<span class="gchip">${quiz.ans[x.q.id]===x.q.a?'✅':x.q.id in quiz.ans?'❌':'⏭️'} Q${x.n+1} · ${x.s}s</span>`).join('')}</div>
  ${strong.length?`<p class="small" style="margin-top:10px"><b>💪 Strong:</b> ${strong.map(c=>`<span class="gchip ok">${esc(c)}</span>`).join('')}</p>`:''}
  ${weak.length?`<p class="small" style="margin-top:6px"><b>🛠️ Needs work:</b> ${weak.map(c=>`<span class="gchip bad">${esc(c)}</span>`).join('')}</p>`:''}
  <p class="dim small" style="margin-top:10px">Comparison is with your own earlier attempts on this device. There is no all-India rank here — that needs many students' results on a shared server.</p></div>`;
 const k=h.indexOf('<div class="card"><p class="eye">Chapter-wise performance');return k<0?h+extra:h.slice(0,k)+extra+h.slice(k)};

/* ---------- home: "Your day" panel ---------- */
function gRing(p,inner){const r=52,c=2*Math.PI*r;return `<svg viewBox="0 0 128 128" class="gringsvg" aria-hidden="true"><defs><linearGradient id="grg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#FACC15"/><stop offset=".5" stop-color="#FB923C"/><stop offset="1" stop-color="#EC4899"/></linearGradient></defs>
 <circle cx="64" cy="64" r="${r}" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="64" cy="64" r="${r}" fill="none" stroke="url(#grg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,p))}" transform="rotate(-90 64 64)" style="transition:stroke-dashoffset .8s"/></svg><div class="gringc">${inner}</div>`}
function gDayPanel(){const g=gS(),d=g.days[gDay()]||{xp:0,q:0,c:0,best:0,subj:[],ll:0,daily:0,live:0,claimed:[],dailyPct:null};const qs=gQuests();const nb=Object.keys(g.badges).length;
 const alive=g.st.last===gDay();const yd=new Date();yd.setDate(yd.getDate()-1);const streak=(alive||g.st.last===gDay(yd))?g.st.n:0;
 return `<section class="reveal"><div class="gday"><div class="gdayh"><div><p class="eye">Your day</p><h2>Keep the streak alive 🔥</h2></div><button class="btn ghost sm" onclick="go('achieve')">🏆 Badges ${nb}/${GB.length} →</button></div>
 <div class="gdayg"><div class="gringw">${gRing(d.xp/g.goal,`<b>${d.xp}</b><small>/ ${g.goal} XP</small>`)}<div class="gflame${alive?' on':''}">🔥 <b>${streak}</b> day${streak===1?'':'s'}${g.st.fz?` · 🧊×${g.st.fz}`:''}</div></div>
 <div class="gquests"><h3>🎯 Today's quests</h3>${qs.map(q=>{const v=Math.min(q.n,q.v(d)),done=d.claimed.includes(q.id);return `<div class="gqrow${done?' done':''}"><span class="gqi">${done?'✅':q.ic}</span><div><b>${q.t}</b><div class="gqbar"><i style="width:${100*v/q.n}%"></i></div></div><em>${done?'+20':v+'/'+q.n}</em></div>`}).join('')}</div>
 <div class="gplay"><button class="gpbtn d" onclick="startDaily()"><span>🗓️</span><b>Daily Quiz</b><small>${d.daily?`Done today · ${d.dailyPct}%`:'10 questions · new every day'}</small></button>
 <button class="gpbtn l" onclick="go('live')"><span>🎮</span><b>Live Quiz</b><small>Play with your class</small></button></div></div></div></section>`}
const _gHome=V.home;V.home=()=>{const h=_gHome();const i=h.indexOf('</section>');return i<0?gDayPanel()+h:h.slice(0,i+10)+gDayPanel()+h.slice(i+10)};

/* ---------- achievements page ---------- */
V.achieve=()=>{const g=gS();const days=[];for(let i=13;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=gDay(d);days.push([d.toLocaleDateString('en-IN',{weekday:'narrow'}),(g.days[k]||{}).xp||0,i===0])}
 const mx=Math.max(g.goal,...days.map(x=>x[1]));
 return `<div class="sechead"><div><p class="eye">Achievements</p><h2>🏆 Your trophy room</h2><p>XP, streaks and badges are saved on this device${db.user()?' for '+esc(db.user().name):''}.</p></div></div>
 <div class="g4 gstats"><div class="card stat" style="--c:#F59E0B"><b>⭐ ${g.xp}</b><small>Total XP</small></div><div class="card stat" style="--c:#EF4444"><b>🔥 ${g.st.n}</b><small>Current streak (best ${g.st.best})</small></div><div class="card stat" style="--c:#0EA5E9"><b>🧊 ${g.st.fz}</b><small>Streak freezes (earn 1 every 7 days, max 2)</small></div><div class="card stat" style="--c:#7A5AF8"><b>✍️ ${g.tot.q}</b><small>Questions answered</small></div></div>
 <div class="card"><h3>🎚️ Daily goal</h3><p class="dim small">How much XP do you want to earn each day?</p><div class="chips" style="margin-top:10px">${[[20,'🙂 Casual'],[50,'😊 Regular'],[100,'😎 Serious'],[150,'🚀 Intense']].map(([n,l])=>`<button class="chip${g.goal===n?' on':''}" onclick="gSetGoal(${n})">${l} · ${n} XP</button>`).join('')}</div>
 <h3 style="margin-top:18px">📅 Last 14 days</h3><div class="gbars">${days.map(([l,v,today])=>`<div class="gbarc${today?' t':''}" title="${v} XP"><i style="height:${Math.max(3,100*v/mx)}%;${v>=g.goal?'':'opacity:.55'}"></i><small>${l}</small></div>`).join('')}<span class="ggoal" style="bottom:calc(22px + ${Math.round(138*g.goal/mx)}px)">goal</span></div></div>
 <div class="card"><h3>🏅 Badges · ${Object.keys(g.badges).length}/${GB.length}</h3><div class="gbadges">${GB.map((b,i)=>{const got=g.badges[b[0]];return `<div class="gbadge${got?' got':''}" style="--h:${(i*37)%360}"><span>${got?b[1]:'🔒'}</span><b>${esc(b[2])}</b><small>${esc(b[3])}</small>${got?`<em>${got}</em>`:''}</div>`}).join('')}</div></div>`};

/* ---------- 3. LIVE QUIZ ---------- */
let LQ={v:'home',set:{cls:'',subj:'',n:10,T:20,mode:'room'}};let LQR=null,_lqP=null;
function lqRoom(){if(!_lqP){const c=window.claude;_lqP=(c&&c.use?c.use('room').catch(()=>null):Promise.resolve(null)).then(r=>{LQR=r||(typeof MQRoom!=='undefined'?MQRoom:null);LQ.ready=true;if(view==='live')render();return r})}return _lqP}
function lqClean(html){const d=new DOMParser().parseFromString('<div>'+String(html||'')+'</div>','text/html');const W=/^(SUP|SUB|B|I|EM|STRONG|BR)$/;
 const walk=n=>[...n.childNodes].map(c=>c.nodeType===3?esc(c.textContent):c.nodeType===1&&!/^(SCRIPT|STYLE|SVG)$/.test(c.tagName)?(W.test(c.tagName)?(c.tagName==='BR'?'<br>':`<${c.tagName.toLowerCase()}>${walk(c)}</${c.tagName.toLowerCase()}>`):walk(c)):'').join('');
 const root=d.body.firstChild;return root?walk(root):''}
const LQC=[['#7A5AF8','#A78BFA','⭐'],['#0EA5E9','#38BDF8','🌙'],['#F59E0B','#FBBF24','☀️'],['#14B8A6','#2DD4BF','💧']];
const LQAV=['🦁','🐯','🐼','🦊','🐸','🐵','🦄','🐙','🐧','🦉','🐬','🦋'];
const LQTEAMS=[['Team Neem','🌳'],['Team Mango','🥭'],['Team Lotus','🪷'],['Team Peacock','🦚']];
let _ac=null;function lqBeep(f,ms,type){if(store.get('lqMute',false))return;try{_ac=_ac||new (window.AudioContext||window.webkitAudioContext)();const o=_ac.createOscillator(),g=_ac.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.08,_ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,_ac.currentTime+ms/1000);o.connect(g).connect(_ac.destination);o.start();o.stop(_ac.currentTime+ms/1000)}catch(e){}}
function lqChime(ok){ok?[523,659,784].forEach((f,i)=>setTimeout(()=>lqBeep(f,180),i*110)):lqBeep(196,300,'triangle')}
function lqSrc(){if(LQ.set.src==='gk'){const sel=LQ.set.gk&&LQ.set.gk.length?LQ.set.gk:GK.map(t=>t.id);const lvI={easy:0,std:1,adv:2}[LQ.set.lv];return {cls:[],sub:[],pool:[].concat(...GK.filter(t=>sel.includes(t.id)).map(t=>t.q.filter(r=>lvI===undefined||r[0]===lvI)))}}const all=db.qs().filter(q=>q.type!=='Picture'&&q.o&&q.o.length===4);const cls=uniq(all.map(q=>q.cls));const s=LQ.set;const sub=uniq(all.filter(q=>!s.cls||q.cls===s.cls).map(q=>q.subj));
 const pool=all.filter(q=>(!s.cls||q.cls===s.cls)&&(!s.subj||q.subj===s.subj)&&(!s.lv||(q.diff||'std')===s.lv));return {cls,sub,pool}}
const LQLV=[['','🎯','Mixed','Easy → hard'],['easy','🟢','Basic','Easy questions'],['std','🔵','Standard','Normal level'],['adv','🟣','High level','Hard questions']];
function lqGkLevel(ids,l,n){const out=[];GK.filter(t=>ids.includes(t.id)).forEach(t=>t.q.forEach((r,i)=>{if(r[0]===l)out.push([t,i])}));return shuffle(out).slice(0,n).map(([t,i])=>gkItem(t,i))}
function lqSet(k,v){LQ.set[k]=k==='n'||k==='T'?+v:v;if(k==='cls')LQ.set.subj='';render()}
function lqStop(){clearInterval(LQ.tick);clearInterval(LQ.beat);LQ.tick=LQ.beat=null;if(LQ.g)LQ.g.leave().catch(()=>{});LQ.g=null}
function lqExit(){lqStop();if(LQ.pg)LQ.pg.leave().catch(()=>{});LQ={v:'home',set:LQ.set,ready:LQ.ready};render()}
/* host */
async function lqHost(){const s=LQ.set;const {pool}=lqSrc();if(!pool.length){alert(t('noQ'));return}
 const items=s.src==='gk'?(s.lv?lqGkLevel(s.gk&&s.gk.length?s.gk:GK.map(t=>t.id),{easy:0,std:1,adv:2}[s.lv],s.n):gkOrdered(s.gk&&s.gk.length?s.gk:GK.map(t=>t.id),s.n)).map(it=>({q:lqClean(it.q),o:it.o.map(lqClean),a:it.a,ex:lqClean(it.ex)+' 📚 '+esc(it.ref)})):shuffle(pool).slice(0,s.n).map(q=>({q:lqClean(q.q).slice(0,600),o:q.o.map(o=>lqClean(o).slice(0,160)),a:q.a,ex:lqClean(q.ex||'').slice(0,300)}));
 Object.assign(LQ,{saved:0,v:'host',pin:String(Math.floor(100000+Math.random()*900000)),qs:items,qi:-1,phase:'lobby',T:s.T,mode:s.mode,players:{},sc:{},ok:{},streak:{},teams:LQTEAMS.slice(0,4).map(([n,e])=>({n,e,sc:0,on:true,hit:false})),dist:[0,0,0,0],gain:{}});
 if(s.mode==='room'){if(!LQR){alert('Live join is not available on this page. Use Team mode instead.');LQ.v='setup';return render()}
  try{LQ.g=await LQR.join('lq-'+LQ.pin);LQ.g.presence({role:'host'});LQ.g.onPeers(ch=>{lqPeers(ch.peers);if(ch.joined.length)lqBroadcast()});LQ.beat=setInterval(lqBroadcast,2500)}
  catch(e){alert('Could not open a live room ('+(e&&e.code||'error')+'). Use Team mode instead.');LQ.v='setup';return render()}}
 render()}
function lqPeers(ps){const P={};LQ.names=LQ.names||{};ps.forEach(p=>{const r=p.presence||{};if(r.role==='p'&&typeof r.name==='string'){LQ.names[p.peer]=String(r.name).slice(0,16);P[p.peer]={name:String(r.name).slice(0,16),av:LQAV.includes(r.av)?r.av:'🙂',a:r.a&&typeof r.a==='object'?r.a:null}}});LQ.players=P;
 if(LQ.phase==='q'){const n=Object.keys(P).length,ans=Object.values(P).filter(x=>x.a&&x.a.qi===LQ.qi).length;const el=document.getElementById('lqAns');if(el)el.textContent=ans+' / '+n;if(n&&ans>=n)lqReveal()}else if(LQ.phase==='lobby'&&view==='live')render()}
function lqBoard(){const P=LQ.players;const ids=Object.keys(P).concat(Object.keys(LQ.sc).filter(k=>!P[k]));return ids.map(id=>({id,name:(P[id]||{}).name||(LQ.names||{})[id]||'Player',av:(P[id]||{}).av||'🙂',sc:LQ.sc[id]||0,g:LQ.gain[id]||0})).sort((a,b)=>b.sc-a.sc)}
function lqBroadcast(){if(!LQ.g)return;const q=LQ.qs[LQ.qi];const b=lqBoard();const res={};b.forEach((p,i)=>res[p.id]=[p.sc,i+1,p.g]);
 const data={pin:LQ.pin,ph:LQ.phase,qi:LQ.qi,n:LQ.qs.length,T:LQ.T,left:LQ.phase==='q'?Math.max(0,LQ.endAt-Date.now()):0,
  q:(LQ.phase==='q'||LQ.phase==='reveal')&&q?{q:q.q,o:q.o}:null,c:LQ.phase==='reveal'?q.a:null,top:b.slice(0,5).map(p=>[p.name,p.av,p.sc]),res};
 let s=JSON.stringify(data);if(s.length>3900&&data.q&&q&&typeof MQRoom!=='undefined'&&LQR!==MQRoom){data.q={q:q.q.slice(0,300),o:q.o.map(o=>o.slice(0,60))};}LQ.g.emit('lq',data).catch(()=>{})}
function lqNext(){LQ.qi++;if(LQ.qi>=LQ.qs.length)return lqEnd();LQ.phase='q';LQ.dist=[0,0,0,0];LQ.gain={};LQ.teams.forEach(t=>t.hit=false);LQ.endAt=Date.now()+LQ.T*1000;
 clearInterval(LQ.tick);LQ.tick=setInterval(()=>{const left=LQ.endAt-Date.now();const el=document.getElementById('lqT');if(el){el.textContent=Math.max(0,Math.ceil(left/1000));el.parentNode.style.setProperty('--p',Math.max(0,left/(LQ.T*1000)))}
  if(left<=3000&&left>0&&Math.ceil(left/1000)!==LQ._lb){LQ._lb=Math.ceil(left/1000);lqBeep(880,90)}if(left<=0)lqReveal()},200);lqBroadcast();render()}
function lqReveal(){if(LQ.phase!=='q')return;clearInterval(LQ.tick);LQ.phase='reveal';const q=LQ.qs[LQ.qi];
 Object.entries(LQ.players).forEach(([id,p])=>{const a=p.a;if(!a||a.qi!==LQ.qi||!(a.k>=0&&a.k<4))return;LQ.dist[a.k]++;if(a.k===q.a){const ms=Math.max(0,Math.min(LQ.T*1000,+a.ms||0));LQ.streak[id]=(LQ.streak[id]||0)+1;LQ.ok=LQ.ok||{};LQ.ok[id]=(LQ.ok[id]||0)+1;
  const g=Math.round(500+500*ms/(LQ.T*1000))+Math.min(300,(LQ.streak[id]-1)*100);LQ.gain[id]=g;LQ.sc[id]=(LQ.sc[id]||0)+g}else LQ.streak[id]=0});
 Object.keys(LQ.sc).forEach(id=>{if(!(id in LQ.gain))LQ.gain[id]=0});lqChime(true);lqBroadcast();render()}
function lqTeamHit(i){LQ.teams[i].hit=!LQ.teams[i].hit;render()}
function lqToBoard(){if(LQ.mode==='team')LQ.teams.forEach(t=>{if(t.on&&t.hit)t.sc+=1000});LQ.phase='board';lqBroadcast();render()}
function lqSave(){try{if(LQ.saved)return;LQ.saved=1;const st=LQ.set||{},tot=(LQ.qs||[]).length;if(!tot)return;const when=new Date().toISOString();const quiz=('Live Quiz'+(st.cls?' · '+st.cls:'')+(st.subj?' · '+st.subj:'')).slice(0,80);
 const rows=LQ.mode==='team'?LQ.teams.filter(t=>t.on).map(t=>({quiz,name:'Team '+t.n,cls:String(st.cls||''),sec:'',score:Math.round(t.sc/1000),total:tot,pts:t.sc,date:when})):lqBoard().map(p=>{const ok=(LQ.ok||{})[p.id]||0;return {quiz,name:String(p.name||'Player'),cls:String(st.cls||''),sec:'',score:ok,total:tot,wrong:tot-ok,skipped:0,pts:p.sc,date:when}});
 if(!rows.length)return;fetch((window.EV_API||'')+'api/quiz-results.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({rows}),keepalive:true}).catch(()=>{})}catch(e){}}
function lqEnd(){clearInterval(LQ.tick);LQ.phase='end';lqBroadcast();lqSave();[523,659,784,1047].forEach((f,i)=>setTimeout(()=>lqBeep(f,220),i*140));gAward(5,{live:1});render()}
function lqTeamName(i,v){LQ.teams[i].n=String(v).slice(0,20)}
/* player */
async function lqJoin(){const pin=(document.getElementById('lqPin').value||'').replace(/\D/g,'');const name=(document.getElementById('lqName').value||'').trim().slice(0,16);
 if(pin.length!==6||!name){alert('Enter the 6-digit game PIN and your nickname.');return}if(!LQR){alert('Live join is not available on this page.');return}
 LQ.v='player';LQ.me={pin,name,av:LQ.av||LQAV[Math.floor(Math.random()*LQAV.length)],st:null,ans:null,last:Date.now(),xpq:-1};render();
 try{LQ.pg=await LQR.join('lq-'+pin);LQ.pg.presence({role:'p',name,av:LQ.me.av,a:null});
  LQ.pg.on('lq',m=>{const d=m.data;if(!d||d.pin!==pin)return;const prev=LQ.me.st;LQ.me.st=d;LQ.me.last=Date.now();LQ.me.peer=LQ.me.peer||(LQ.pg.peers().find(p=>p.sameTab)||{}).peer;
   if(d.ph==='q'&&(!prev||prev.qi!==d.qi||prev.ph!=='q')){LQ.me.ans=null;LQ.me.endAt=Date.now()+d.left}
   if(d.ph==='reveal'&&LQ.me.xpq!==d.qi){LQ.me.xpq=d.qi;const ok=LQ.me.ans&&LQ.me.ans.qi===d.qi&&LQ.me.ans.k===d.c;lqChime(ok);gAward(ok?10:0,{q:LQ.me.ans?1:0,c:ok?1:0})}
   if(d.ph==='end'&&(!prev||prev.ph!=='end'))gAward(5,{live:1});
   if(!prev||prev.ph!==d.ph||prev.qi!==d.qi||d.ph==='lobby')render()});
  clearInterval(LQ.ptick);LQ.ptick=setInterval(()=>{const el=document.getElementById('lqPT');if(el&&LQ.me.endAt)el.textContent=Math.max(0,Math.ceil((LQ.me.endAt-Date.now())/1000))},250);render()}
 catch(e){alert('Could not join ('+(e&&e.code||'error')+'). Check the PIN.');LQ.v='join';render()}}
function lqAnswer(k){const st=LQ.me&&LQ.me.st;if(!st||st.ph!=='q'||LQ.me.ans)return;const ms=Math.max(0,(LQ.me.endAt||0)-Date.now());LQ.me.ans={qi:st.qi,k,ms};LQ.pg.presence({a:{qi:st.qi,k,ms}});lqBeep(660,80);render()}
/* views */
function lqTiles(q,opts){opts=opts||{};return `<div class="lqtiles">${q.o.map((o,k)=>{const[c1,c2,ic]=LQC[k];const st=opts.c==null?'':k===opts.c?' ok':' dim';const n=opts.dist?opts.dist[k]:null;
 return `<button class="lqtile${st}${opts.sel===k?' sel':''}" style="--c1:${c1};--c2:${c2}" ${opts.click?`onclick="lqAnswer(${k})"`:'disabled'}><span class="lqic">${opts.c!=null&&k===opts.c?'✔':ic}</span><span class="lqo">${o}</span>${n!=null?`<em>${n}</em>`:''}</button>`}).join('')}</div>`}
function lqPodium(rows){const p=[rows[1],rows[0],rows[2]];return `<div class="lqpod">${p.map((r,i)=>r?`<div class="lqpc p${i}"><span class="lqav">${r.av||'🏅'}</span><b>${esc(r.name)}</b><small>${r.sc} pts</small><div class="lqblock">${['🥈','🥇','🥉'][i]}</div></div>`:'<div></div>').join('')}</div>`}
V.live=()=>{lqRoom();const L=LQ;const mute=store.get('lqMute',false);const head=`<div class="lqhead"><h2>🎮 Live Quiz</h2><div class="row" style="flex:0 0 auto;gap:8px"><button class="iconbtn" onclick="store.set('lqMute',${!mute});render()" title="Sound">${mute?'🔇':'🔊'}</button>${L.v!=='home'?`<button class="btn ghost sm" onclick="lqExit()">✕ Exit</button>`:''}</div></div>`;
 if(L.v==='home')return `<div class="lqhero"><div class="lqfl" aria-hidden="true">${['⭐','🌙','☀️','💧','🏆','🎉'].map((e,i)=>`<i style="left:${8+i*16}%;animation-delay:${i*.5}s">${e}</i>`).join('')}</div><h1>🎮 Live Quiz</h1><p>Turn any chapter into a fast, fun class game. Points for right answers — and for speed!</p></div>
 <div class="lqchoose"><button class="lqbig h" onclick="LQ.v='setup';render()"><span>🧑‍🏫</span><b>Host a game</b><small>For teachers · show on the projector or smart board</small></button><button class="lqbig j" onclick="LQ.v='join';render()"><span>📱</span><b>Join a game</b><small>For students · enter the PIN from the big screen</small></button><button class="lqbig g" onclick="LQ.v='gk';render()"><span>🧠</span><b>GK Challenge</b><small>Pick your topics · easy → standard → hard</small></button></div>
 <div class="card lqhow"><h3>How it works</h3><ol><li><b>Teacher</b> picks a class, subject and number of questions, then starts the game.</li><li><b>Phone mode:</b> students open this website on their phones, tap <b>Join</b> and type the 6-digit PIN.</li><li><b>Team mode:</b> no phones needed — the class plays in teams on one screen and the teacher taps which teams got it right.</li><li>Fast correct answers earn more points (up to 1,000) with bonus points for answer streaks. A leaderboard appears after each question and a podium at the end.</li></ol>
 <p class="dim small">${!L.ready?'⏳ Checking live connection…':LQR?'🟢 Live phone mode is available on this page.':'🟡 Live phone mode is not available here (it needs the live room of the private preview, or a real-time server on your own hosting — Not configured). Team mode works everywhere.'}</p></div>`;
 if(L.v==='setup'){const {cls,sub,pool}=lqSrc();const s=L.set;
  const gsel=s.gk||[];return head+`<div class="card lqset"><h3>🧑‍🏫 Set up your game</h3><div class="lqmodes" style="margin-bottom:10px"><button class="lqmode${s.src!=='gk'?' on':''}" onclick="lqSet('src','school')"><span>📘</span><b>School & exam syllabus</b><small>Pick class, subject</small></button><button class="lqmode${s.src==='gk'?' on':''}" onclick="lqSet('src','gk')"><span>🌍</span><b>General Knowledge</b><small>Pick topics · easy → hard</small></button></div>
  ${s.src==='gk'?`<div class="gktopics">${GK.map(t=>`<button class="gktopic${gsel.includes(t.id)?' on':''}" style="--g1:${t.c[0]};--g2:${t.c[1]}" onclick="LQ.set.gk=LQ.set.gk||[];const i=LQ.set.gk.indexOf('${t.id}');i<0?LQ.set.gk.push('${t.id}'):LQ.set.gk.splice(i,1);render()"><span>${t.ic}</span><b>${t.n}</b>${gsel.includes(t.id)?'<i>✓</i>':''}</button>`).join('')}</div><p class="dim small">${gsel.length?'':'No topic picked — all topics will be mixed. '}${s.lv?'':'Questions go from easy to standard to hard.'}</p>`:''}<div class="lqgrid">
  ${s.src==='gk'?'':`<label>Class / exam<select class="sel" onchange="lqSet('cls',this.value)"><option value="">All (mixed)</option>${cls.map(c=>`<option ${c===s.cls?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
  <label>Subject<select class="sel" onchange="lqSet('subj',this.value)"><option value="">All subjects</option>${sub.map(c=>`<option ${c===s.subj?'selected':''}>${esc(c)}</option>`).join('')}</select></label>`}
  </div><h3 style="margin-top:14px">Question level</h3><div class="lqlvs">${LQLV.map(([k,ic,n,d])=>`<button class="lqlv${(s.lv||'')===k?' on':''}" onclick="lqSet('lv','${k}')"><span>${ic}</span><b>${n}</b><small>${d}</small></button>`).join('')}</div><div class="lqgrid">
  <label>Questions<select class="sel" onchange="lqSet('n',this.value)">${[5,10,15,20].map(n=>`<option ${n===s.n?'selected':''}>${n}</option>`).join('')}</select></label>
  <label>Time per question<select class="sel" onchange="lqSet('T',this.value)">${[10,20,30,60].map(n=>`<option value="${n}" ${n===s.T?'selected':''}>${n} seconds</option>`).join('')}</select></label></div>
  <p class="dim small">${pool.length} questions available for this choice${pool.length<s.n?` — the game will use all ${pool.length}`:''}.</p>
  <h3 style="margin-top:14px">Game mode</h3><div class="lqmodes"><button class="lqmode${s.mode==='room'?' on':''}" onclick="lqSet('mode','room')" ${LQR?'':'disabled'}><span>📱</span><b>Phones join with PIN</b><small>${LQR?'Each student answers on their own phone':'Not available on this page'}</small></button>
  <button class="lqmode${s.mode==='team'||!LQR?' on':''}" onclick="lqSet('mode','team')"><span>👥</span><b>Team mode · one screen</b><small>No phones needed</small></button></div>
  <button class="btn p lqgo" onclick="${!LQR&&s.mode==='room'?"LQ.set.mode='team';":''}lqHost()" ${pool.length?'':'disabled'}>🚀 Create game</button></div>`}
 if(L.v==='join'){return head+`<div class="card lqjoin"><div class="lqjoinh">📱</div><h3>Join a game</h3><input id="lqPin" class="lqin pin" inputmode="numeric" maxlength="6" placeholder="Game PIN" autocomplete="off"><input id="lqName" class="lqin" maxlength="16" placeholder="Your nickname" autocomplete="off">
  <p class="small dim">Pick your buddy</p><div class="lqavs">${LQAV.map(a=>`<button class="${L.av===a?'on':''}" onclick="LQ.av='${a}';document.querySelectorAll('.lqavs button').forEach(b=>b.classList.toggle('on',b.textContent==='${a}'))">${a}</button>`).join('')}</div>
  <button class="btn p lqgo" onclick="lqJoin()" ${LQR?'':'disabled'}>Enter ➜</button>${LQR?'':`<p class="small dim">Live join is not available on this page. Ask your teacher to use Team mode.</p>`}<p class="small dim">Use a nickname, not your full name.</p></div>`}
 if(L.v==='host'){const q=L.qs[L.qi];const team=L.mode==='team';const np=Object.keys(L.players).length;
  if(L.phase==='lobby')return head+`<div class="lqlobby"><div class="lqpinbox">${team?'<p>Team mode</p><h1>👥 Ready?</h1>':`<p>Join on <b>Saurabh Eduverse → 🎮 Live → Join</b> with</p><div class="lqpin">${L.pin.slice(0,3)} ${L.pin.slice(3)}</div>`}</div>
   ${team?`<div class="card"><h3>Teams</h3><div class="lqteams">${L.teams.map((t,i)=>`<label class="lqteam${t.on?'':' off'}"><span>${t.e}</span><input value="${esc(t.n)}" onchange="lqTeamName(${i},this.value)" aria-label="Team name"><input type="checkbox" ${t.on?'checked':''} onchange="LQ.teams[${i}].on=this.checked;render()" aria-label="Playing"></label>`).join('')}</div></div>`
   :`<div class="card"><h3>Players · ${np}</h3><div class="lqplayers">${np?Object.values(L.players).map(p=>`<span class="lqpl">${p.av} ${esc(p.name)}</span>`).join(''):'<p class="dim">Waiting for players to join…</p>'}</div></div>`}
   <button class="btn p lqgo" onclick="lqNext()" ${team?(L.teams.filter(t=>t.on).length>=2?'':'disabled'):(np?'':'disabled')}>▶ Start game · ${L.qs.length} questions</button></div>`;
  if(L.phase==='q')return head+`<div class="lqstage"><div class="lqtop"><span class="lqbadge">Q ${L.qi+1} / ${L.qs.length}</span><div class="lqtimer" style="--p:1"><b id="lqT">${L.T}</b></div><span class="lqbadge">${team?'👥 Teams':`📨 <b id="lqAns">${Object.values(L.players).filter(x=>x.a&&x.a.qi===L.qi).length} / ${np}</b>`}</span></div>
   <div class="lqq">${q.q}</div>${lqTiles(q)}<div class="row" style="justify-content:center;margin-top:12px"><button class="btn ghost sm" onclick="lqReveal()">⏭ Show answer now</button></div></div>`;
  if(L.phase==='reveal')return head+`<div class="lqstage"><div class="lqtop"><span class="lqbadge">Q ${L.qi+1} / ${L.qs.length}</span><span class="lqbadge ok">✔ Answer</span></div><div class="lqq">${q.q}</div>${lqTiles(q,{c:q.a,dist:team?null:L.dist})}
   ${q.ex?`<div class="lqex">💡 ${q.ex}</div>`:''}${team?`<div class="card"><h3>Which teams got it right? Tap them</h3><div class="lqhit">${L.teams.map((t,i)=>t.on?`<button class="${t.hit?'on':''}" onclick="lqTeamHit(${i})">${t.e} ${esc(t.n)} ${t.hit?'✅':''}</button>`:'').join('')}</div></div>`:''}
   <button class="btn p lqgo" onclick="lqToBoard()">Leaderboard ➜</button></div>`;
  if(L.phase==='board'){const rows=team?L.teams.filter(t=>t.on).map(t=>({name:t.n,av:t.e,sc:t.sc,g:t.hit?1000:0})).sort((a,b)=>b.sc-a.sc):lqBoard().slice(0,5);const mx=Math.max(1,...rows.map(r=>r.sc));
   return head+`<div class="lqstage"><h2 style="text-align:center">🏆 Leaderboard</h2><div class="lqlb">${rows.map((r,i)=>`<div class="lqrow" style="--w:${100*r.sc/mx}%;animation-delay:${i*.08}s"><span class="lqrk">${i+1}</span><span class="lqav">${r.av}</span><b>${esc(r.name)}</b>${r.g?`<em>+${r.g}</em>`:''}<span class="lqsc">${r.sc}</span></div>`).join('')||'<p class="dim">No answers yet.</p>'}</div>
   <button class="btn p lqgo" onclick="lqNext()">${L.qi+1<L.qs.length?'Next question ➜':'🏁 Final results'}</button></div>`}
  if(L.phase==='end'){const rows=team?L.teams.filter(t=>t.on).map(t=>({name:t.n,av:t.e,sc:t.sc})).sort((a,b)=>b.sc-a.sc):lqBoard();
   return head+`<div class="lqstage lqend">${typeof llBurst==='function'?llBurst(24):''}<h1>🎉 Game over!</h1>${lqPodium(rows)}<div class="lqlb">${rows.slice(3,10).map((r,i)=>`<div class="lqrow" style="--w:0%"><span class="lqrk">${i+4}</span><span class="lqav">${r.av}</span><b>${esc(r.name)}</b><span class="lqsc">${r.sc}</span></div>`).join('')}</div>
   <div class="row" style="justify-content:center"><button class="btn p" onclick="lqStop();LQ.v='setup';render()">🔁 Play again</button><button class="btn ghost" onclick="lqExit()">Exit</button></div></div>`}}
 if(L.v==='player'){const m=L.me,st=m.st;const top=`<div class="lqme"><span class="lqav">${m.av}</span><b>${esc(m.name)}</b>${st&&m.peer&&st.res[m.peer]?`<span class="lqbadge">${st.res[m.peer][0]} pts · #${st.res[m.peer][1]}</span>`:''}</div>`;
  if(!st)return head+top+`<div class="card lqwait"><div class="lqspin"></div><h3>You're in!</h3><p>Waiting for the host to start… Watch the big screen 👀</p></div>`;
  if(st.ph==='lobby')return head+top+`<div class="card lqwait"><div class="lqbounce">${m.av}</div><h3>You're in, ${esc(m.name)}!</h3><p>See your name on the big screen? The game starts soon.</p></div>`;
  if(st.ph==='q'&&st.q)return head+top+`<div class="lqstage p"><div class="lqtop"><span class="lqbadge">Q ${st.qi+1} / ${st.n}</span><div class="lqtimer sm"><b id="lqPT">${Math.ceil(st.left/1000)}</b></div></div><div class="lqq sm">${lqClean(st.q.q)}</div>
   ${m.ans&&m.ans.qi===st.qi?`<div class="card lqwait"><div class="lqbounce">🔒</div><h3>Answer locked in!</h3><p>Waiting for everyone…</p></div>`:lqTiles({o:st.q.o.map(lqClean)},{click:true})}</div>`;
  if(st.ph==='reveal'){const ok=m.ans&&m.ans.qi===st.qi&&m.ans.k===st.c;const r=m.peer&&st.res[m.peer];return head+top+`<div class="lqfb ${ok?'ok':'bad'}">${ok&&typeof llBurst==='function'?llBurst():''}<div class="lqbig2">${ok?'🎉':m.ans&&m.ans.qi===st.qi?'😮':'⏰'}</div><h2>${ok?'Correct!':m.ans&&m.ans.qi===st.qi?'Not this time':'Time\'s up'}</h2>${r&&r[2]?`<p class="lqgain">+${r[2]} points</p>`:''}${r?`<p>You are <b>#${r[1]}</b> with ${r[0]} points</p>`:''}</div>`}
  if(st.ph==='board')return head+top+`<div class="card lqwait"><div class="lqbounce">🏆</div><h3>Look at the leaderboard!</h3>${st.top.map((r,i)=>`<p>${i+1}. ${esc(String(r[1]))} ${esc(String(r[0]))} — ${+r[2]||0}</p>`).join('')}</div>`;
  if(st.ph==='end'){const r=m.peer&&st.res[m.peer];return head+top+`<div class="lqfb ok">${r&&r[1]<=3&&typeof llBurst==='function'?llBurst(24):''}<div class="lqbig2">${r?['🥇','🥈','🥉'][r[1]-1]||'🎖️':'🎖️'}</div><h2>Game over!</h2>${r?`<p>You finished <b>#${r[1]}</b> with <b>${r[0]}</b> points</p>`:''}<button class="btn p" onclick="lqExit()">Done</button></div>`}
  return head+top+`<div class="card lqwait"><div class="lqspin"></div><p>Waiting…</p></div>`}
 return ''};
NAV.splice(3,0,['live','🎮']);Object.assign(T.en,{live:'Live Quiz'});if(T.hi)T.hi.live='लाइव क्विज़';if(T.gu)T.gu.live='લાઇવ ક્વિઝ';
lqRoom();

/* ---------- styles ---------- */
(function(){const st=document.createElement('style');st.textContent=`
#gtoasts{position:fixed;top:76px;left:50%;transform:translateX(-50%);z-index:200;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;width:min(92vw,420px)}
.gtoast{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,#7A5AF8,#EC4899);color:#fff;padding:10px 18px;border-radius:18px;box-shadow:0 12px 28px rgba(122,90,248,.35);font-weight:700;animation:gtin .45s cubic-bezier(.3,1.6,.5,1)}
.gtoast span{font-size:1.5rem}.gtoast.out{opacity:0;transform:translateY(-10px);transition:.35s}@keyframes gtin{from{opacity:0;transform:translateY(-16px) scale(.9)}}
.gday{position:relative;border-radius:28px;padding:22px;background:linear-gradient(135deg,#FFF7ED,#FDF2F8 45%,#EEF2FF);box-shadow:0 14px 34px rgba(236,72,153,.12);margin-top:18px;overflow:hidden}
[data-theme=dark] .gday{background:linear-gradient(135deg,#2A1E10,#2A1530 45%,#1A1F45)}
.gday::after{content:"";position:absolute;right:-60px;top:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(250,204,21,.25),transparent 70%)}
.gdayh{display:flex;justify-content:space-between;align-items:end;gap:10px;flex-wrap:wrap;margin-bottom:14px;position:relative;z-index:1}
.gdayg{display:grid;gap:16px;position:relative;z-index:1}@media(min-width:860px){.gdayg{grid-template-columns:200px 1fr 260px;align-items:center}}
.gringw{display:flex;flex-direction:column;align-items:center;gap:8px}.gringw>div:first-child{position:relative}
.gringsvg{width:150px;height:150px}.gringw{position:relative}.gringc{position:absolute;top:0;left:50%;transform:translateX(-50%);width:150px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center}
.gringc b{font:800 2rem var(--d)}.gringc small{color:var(--dim);font-weight:700}
.gflame{background:var(--line);color:var(--dim);border-radius:999px;padding:6px 16px;font-weight:700}.gflame.on{background:linear-gradient(135deg,#FB923C,#EF4444);color:#fff;box-shadow:0 6px 14px rgba(239,68,68,.3)}
.gquests{background:var(--sf);border-radius:22px;padding:14px 16px;box-shadow:var(--sh)}.gquests h3{margin-bottom:8px}
.gqrow{display:flex;align-items:center;gap:12px;padding:8px 0}.gqrow>div{flex:1}.gqrow b{font-size:.95rem}.gqi{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--t4);font-size:1.25rem;flex:none}
.gqbar{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin-top:5px}.gqbar i{display:block;height:100%;background:linear-gradient(90deg,#FACC15,#FB923C);border-radius:99px;transition:width .6s}
.gqrow em{font-style:normal;font-weight:800;color:var(--dim);min-width:44px;text-align:end}.gqrow.done em{color:var(--ok)}.gqrow.done .gqbar i{background:linear-gradient(90deg,#4ADE80,#16A34A)}
.gplay{display:grid;gap:10px}.gpbtn{display:grid;grid-template-columns:52px 1fr;grid-template-rows:auto auto;align-items:center;column-gap:10px;text-align:start;border:0;border-radius:20px;padding:12px 14px;color:#fff;cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.15);transition:transform .15s}
.gpbtn span{grid-row:span 2;width:52px;height:52px;border-radius:16px;background:rgba(255,255,255,.25);display:grid;place-items:center;font-size:1.6rem}.gpbtn b{font:800 1.1rem var(--d)}.gpbtn small{opacity:.92;font-weight:600}
.gpbtn.d{background:linear-gradient(135deg,#0EA5E9,#6366F1)}.gpbtn.l{background:linear-gradient(135deg,#A855F7,#EC4899)}.gpbtn:hover{transform:translateY(-3px)}.gpbtn:active{transform:translateY(4px);box-shadow:0 2px 0 rgba(0,0,0,.15)}
.gxbar{display:flex;flex-wrap:wrap;gap:8px;background:linear-gradient(135deg,#FFFBEB,#FDF2F8)}[data-theme=dark] .gxbar{background:linear-gradient(135deg,#2A1E10,#2A1530)}
.gxb{padding:7px 14px;border-radius:999px;font-weight:800;color:#5A3A00;background:linear-gradient(135deg,#FDE68A,#F59E0B);animation:gtin .5s both}.gxb.f{background:linear-gradient(135deg,#FB923C,#EF4444);color:#fff}.gxb.b{background:linear-gradient(135deg,#A78BFA,#7C3AED);color:#fff}.gxb.q{background:linear-gradient(135deg,#34D399,#059669);color:#fff}
.gan{margin:14px 0}.ganrow{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:10px}@media(min-width:760px){.ganrow{grid-template-columns:repeat(4,1fr)}}
.gant{border-radius:16px;padding:12px;background:color-mix(in srgb,var(--c) 10%,var(--sf));border:2px solid color-mix(in srgb,var(--c) 30%,transparent)}.gant b{display:block;font:800 1.5rem var(--d);color:var(--c)}.gant small{color:var(--dim);font-weight:600}
.gcmp{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.gcmp span{background:var(--sf2);border:1px solid var(--line);border-radius:999px;padding:6px 12px}.gcmp .gnew{background:linear-gradient(135deg,#FDE68A,#F59E0B);color:#5A3A00;border:0;font-weight:800}
.gslow{margin-top:12px}.gchip{display:inline-block;margin:4px 6px 0 0;padding:4px 10px;border-radius:999px;background:var(--sf2);border:1px solid var(--line);font-size:.85rem}.gchip.ok{background:#DCFCE7;border-color:#86EFAC;color:#14532D}.gchip.bad{background:#FEE2E2;border-color:#FCA5A5;color:#7F1D1D}
.gstats .stat b{font-size:1.5rem}
.gbars{position:relative;display:flex;align-items:flex-end;gap:6px;height:160px;margin-top:10px;padding-bottom:22px}.gbarc{flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;position:relative}
.gbarc i{display:block;width:100%;max-width:34px;border-radius:10px 10px 4px 4px;background:linear-gradient(180deg,#FB923C,#EC4899);transition:height .6s}.gbarc small{position:absolute;bottom:-20px;color:var(--dim);font-weight:700}.gbarc.t small{color:var(--pri)}
.ggoal{position:absolute;left:0;right:0;border-top:2px dashed #F59E0B;font-size:.7rem;color:#B45309;text-align:end;font-weight:800}
.gbadges{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:12px}@media(min-width:640px){.gbadges{grid-template-columns:repeat(4,1fr)}}
.gbadge{position:relative;text-align:center;border-radius:20px;padding:16px 10px;background:var(--sf2);border:2px dashed var(--line);display:flex;flex-direction:column;align-items:center;gap:4px}
.gbadge span{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:2rem;background:var(--line);filter:grayscale(1);opacity:.6}.gbadge small{color:var(--dim);font-size:.78rem}.gbadge em{font-style:normal;font-size:.7rem;color:var(--dim)}
.gbadge.got{border:0;background:linear-gradient(160deg,hsl(var(--h) 90% 96%),var(--sf));box-shadow:0 8px 20px hsla(var(--h),70%,50%,.18)}.gbadge.got span{filter:none;opacity:1;background:linear-gradient(135deg,hsl(var(--h) 90% 70%),hsl(calc(var(--h) + 40) 85% 55%));box-shadow:0 6px 14px hsla(var(--h),70%,50%,.35)}
[data-theme=dark] .gbadge.got{background:linear-gradient(160deg,hsl(var(--h) 40% 20%),var(--sf))}
/* live quiz */
.lqhero{position:relative;overflow:hidden;border-radius:28px;padding:30px 22px;color:#fff;text-align:center;background:linear-gradient(125deg,#4F46E5,#7A5AF8 35%,#EC4899 70%,#F59E0B);box-shadow:0 18px 40px rgba(122,90,248,.3);margin-bottom:16px}
.lqhero h1{color:#fff;font-size:clamp(1.8rem,5vw,2.8rem)}.lqhero p{opacity:.95;font-weight:600;max-width:560px;margin:8px auto 0}
.lqfl i{position:absolute;top:20%;font-style:normal;font-size:1.8rem;opacity:.35;animation:llfloat 6s ease-in-out infinite}
.lqchoose{display:grid;gap:14px;margin-bottom:16px}@media(min-width:700px){.lqchoose{grid-template-columns:1fr 1fr 1fr}}.lqbig.g{background:linear-gradient(135deg,#F59E0B,#EC4899)}
.lqbig{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;border-radius:26px;padding:26px 18px;color:#fff;cursor:pointer;box-shadow:0 8px 0 rgba(0,0,0,.18),0 16px 30px rgba(0,0,0,.1);transition:transform .15s}
.lqbig span{font-size:3rem}.lqbig b{font:800 1.4rem var(--d)}.lqbig small{opacity:.92;font-weight:600}.lqbig.h{background:linear-gradient(135deg,#7A5AF8,#4F46E5)}.lqbig.j{background:linear-gradient(135deg,#14B8A6,#0EA5E9)}.lqbig:hover{transform:translateY(-4px)}.lqbig:active{transform:translateY(5px)}
.lqhow ol{margin:8px 0 8px 20px;display:grid;gap:6px}
.lqhead h2{white-space:nowrap}.lqhead .iconbtn{width:44px;padding:0;justify-content:center}.lqhead .row>*,.lqstage .row>*{flex:0 0 auto}.lqhead{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
.lqgrid{display:grid;gap:12px;margin:10px 0}@media(min-width:700px){.lqgrid{grid-template-columns:1fr 1fr}}.lqgrid label{display:flex;flex-direction:column;gap:6px;font-weight:700}
.lqmodes{display:grid;gap:10px;margin-top:8px}@media(min-width:640px){.lqmodes{grid-template-columns:1fr 1fr}}
.lqmode{display:flex;flex-direction:column;align-items:center;gap:4px;padding:16px;border-radius:20px;border:3px solid var(--line);background:var(--sf);cursor:pointer;color:var(--ink)}.lqmode span{font-size:2rem}.lqmode small{color:var(--dim)}.lqmode.on{border-color:#A855F7;background:linear-gradient(135deg,#F5F0FF,#FDF2F8)}[data-theme=dark] .lqmode.on{background:#2A1E45}.lqmode:disabled{opacity:.45;cursor:not-allowed}
.lqgo{width:100%;justify-content:center;min-height:58px;font-size:1.15rem;margin-top:16px;background:linear-gradient(135deg,#6D5BFF,#A855F7 50%,#EC4899);border:0;box-shadow:0 6px 0 #6D28D9,0 12px 22px rgba(168,85,247,.3)}
.lqjoin{max-width:440px;margin:0 auto;text-align:center;display:flex;flex-direction:column;gap:10px}.lqjoinh{font-size:3rem}
.lqin{border:3px solid var(--line);border-radius:18px;padding:14px;font:800 1.2rem var(--b);text-align:center;background:var(--sf);color:var(--ink)}.lqin.pin{font:800 2rem var(--d);letter-spacing:8px}.lqin:focus{outline:none;border-color:#A855F7}
.lqavs{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.lqavs button{font-size:1.6rem;padding:6px;border-radius:14px;border:2px solid var(--line);background:var(--sf);cursor:pointer}.lqavs button.on{border-color:#A855F7;background:#F5F0FF;transform:scale(1.1)}
.lqlobby{display:grid;gap:14px}.lqpinbox{text-align:center;border-radius:26px;padding:24px;color:#fff;background:linear-gradient(125deg,#4F46E5,#A855F7,#EC4899)}.lqpinbox h1{color:#fff}
.lqpin{font:800 clamp(3rem,12vw,5.5rem) var(--d);letter-spacing:.12em;background:#fff;color:#4F46E5;display:inline-block;padding:4px 26px;border-radius:22px;margin-top:8px;box-shadow:0 10px 24px rgba(0,0,0,.2)}
.lqplayers{display:flex;flex-wrap:wrap;gap:8px}.lqpl{background:linear-gradient(135deg,#EDE9FE,#FCE7F3);border-radius:999px;padding:8px 14px;font-weight:800;animation:gtin .4s both;color:#3B2A6B}
.lqteams{display:grid;gap:10px}@media(min-width:640px){.lqteams{grid-template-columns:1fr 1fr}}.lqteam{display:flex;align-items:center;gap:8px;border:2px solid var(--line);border-radius:16px;padding:8px 12px}.lqteam span{font-size:1.6rem}.lqteam input:not([type]){flex:1;border:0;background:none;font:800 1.05rem var(--b);color:var(--ink)}.lqteam input[type=checkbox]{width:22px;height:22px}.lqteam.off{opacity:.45}
.lqstage{display:flex;flex-direction:column;gap:12px}.lqtop{display:flex;justify-content:space-between;align-items:center;gap:8px}
.lqbadge{background:var(--sf);border-radius:999px;padding:8px 14px;font-weight:800;box-shadow:var(--sh)}.lqbadge.ok{background:var(--ok);color:#fff}
.lqtimer{--p:1;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#A855F7 calc(var(--p)*100%),var(--line) 0);box-shadow:0 8px 20px rgba(168,85,247,.3)}.lqtimer b{width:66px;height:66px;border-radius:50%;background:var(--sf);display:grid;place-items:center;font:800 1.8rem var(--d)}
.lqtimer.sm{width:60px;height:60px;background:linear-gradient(135deg,#A855F7,#EC4899)}.lqtimer.sm b{width:48px;height:48px;font-size:1.3rem}
.lqq{background:var(--sf);border-radius:24px;padding:22px;text-align:center;font:800 clamp(1.2rem,3vw,1.9rem)/1.45 var(--d);box-shadow:0 12px 30px rgba(30,60,140,.1)}.lqq.sm{font-size:1.1rem;padding:14px}
.lqtiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}.lqtile{position:relative;display:flex;align-items:center;gap:12px;min-height:92px;border:0;border-radius:22px;padding:14px;color:#fff;text-align:start;font:800 clamp(1rem,2.3vw,1.35rem) var(--b);background:linear-gradient(135deg,var(--c2),var(--c1));box-shadow:0 7px 0 color-mix(in srgb,var(--c1) 70%,#000);transition:transform .12s,opacity .3s}
.lqtile:not(:disabled){cursor:pointer}.lqtile:not(:disabled):active{transform:translateY(6px);box-shadow:0 1px 0 color-mix(in srgb,var(--c1) 70%,#000)}.lqic{flex:none;width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.28);display:grid;place-items:center;font-size:1.5rem}
.lqtile.dim{opacity:.35;filter:saturate(.4)}.lqtile.ok{outline:5px solid #fff;box-shadow:0 0 0 9px var(--ok),0 7px 20px rgba(22,163,74,.4);animation:llpop 1s ease-in-out 2}.lqtile em{position:absolute;top:8px;inset-inline-end:12px;font-style:normal;background:rgba(0,0,0,.25);border-radius:999px;padding:2px 10px}
@media(max-width:560px){.lqtile{min-height:80px;font-size:1rem}.lqtiles{gap:8px}}
.lqstage.p .lqtile{min-height:120px}
.lqex{background:var(--t3);border-radius:18px;padding:12px 16px;font-weight:600}
.lqhit{display:flex;flex-wrap:wrap;gap:10px}.lqhit button{border:3px solid var(--line);background:var(--sf);border-radius:18px;padding:12px 18px;font:800 1.05rem var(--b);cursor:pointer;color:var(--ink)}.lqhit button.on{border-color:var(--ok);background:#DCFCE7;color:#14532D}
.lqlb{display:grid;gap:8px;max-width:720px;margin:0 auto;width:100%}.lqrow{position:relative;display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:18px;background:var(--sf);box-shadow:var(--sh);overflow:hidden;animation:gtin .5s both}
.lqrow::before{content:"";position:absolute;inset:0;width:var(--w);background:linear-gradient(90deg,rgba(168,85,247,.16),rgba(236,72,153,.12));transition:width .8s}.lqrow>*{position:relative}
.lqrk{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#A855F7,#EC4899);color:#fff;font-weight:800}.lqrow b{flex:1}.lqrow em{font-style:normal;color:var(--ok);font-weight:800}.lqsc{font:800 1.15rem var(--d)}.lqav{font-size:1.6rem}
.lqend{position:relative;text-align:center}.lqpod{display:grid;grid-template-columns:repeat(3,1fr);align-items:end;gap:10px;max-width:560px;margin:10px auto}
.lqpc{display:flex;flex-direction:column;align-items:center;gap:2px;animation:gtin .6s both}.lqpc .lqav{font-size:2.6rem}.lqpc small{color:var(--dim);font-weight:700}
.lqblock{width:100%;border-radius:16px 16px 6px 6px;display:grid;place-items:start center;padding-top:10px;font-size:2rem;margin-top:6px;color:#fff}
.lqpc.p0 .lqblock{height:110px;background:linear-gradient(180deg,#CBD5E1,#94A3B8)}.lqpc.p1 .lqblock{height:160px;background:linear-gradient(180deg,#FDE68A,#F59E0B)}.lqpc.p2 .lqblock{height:80px;background:linear-gradient(180deg,#FDBA74,#C2410C)}.lqpc.p1{animation-delay:.3s}.lqpc.p2{animation-delay:.15s}
.lqme{display:flex;align-items:center;gap:10px;margin-bottom:10px}.lqme b{flex:1}
.lqwait{text-align:center;padding:30px 18px}.lqbounce{font-size:3.4rem;animation:llbob2 2s ease-in-out infinite}.lqspin{width:54px;height:54px;border-radius:50%;border:6px solid var(--line);border-top-color:#A855F7;margin:0 auto 14px;animation:llspin 1s linear infinite}
.lqfb{position:relative;text-align:center;border-radius:28px;padding:34px 18px;color:#fff}.lqfb.ok{background:linear-gradient(135deg,#22C55E,#0EA5A4)}.lqfb.bad{background:linear-gradient(135deg,#F43F5E,#F59E0B)}.lqfb h2{color:#fff}.lqbig2{font-size:4rem}.lqgain{font:800 1.6rem var(--d)}
@media(prefers-reduced-motion:reduce){.gtoast,.gxb,.lqpl,.lqrow,.lqpc,.lqbounce,.lqfl i,.lqtile.ok{animation:none!important}}`;document.head.appendChild(st)})();

document.head.insertAdjacentHTML('beforeend',`<style>
.lqlvs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:6px 0 4px}
.lqlv{border:2px solid #dbeafe;background:#fff;border-radius:14px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;color:inherit}
.lqlv span{font-size:22px}.lqlv b{font-size:14px}.lqlv small{font-size:11px;opacity:.7;text-align:center}
.lqlv.on{border-color:#2563eb;background:#eff6ff;box-shadow:0 0 0 3px #bfdbfe}
[data-theme=dark] .lqlv{background:#1e293b;border-color:#334155}[data-theme=dark] .lqlv.on{background:#1e3a8a;border-color:#60a5fa}
@media(max-width:520px){.lqlvs{grid-template-columns:1fr 1fr}}
</style>`);

/* Game Zone list — generated from the Eduverse Lab games/catalog.js */
/* Built-in copy of games/catalog.js (used if that file cannot load). The live list comes from games/catalog.js. */
let GZ_GAMES=[{"cls":1,"path":"class-1/festival-islands-3d","title":"Festival Islands 3D","ch":12,"topic":"fest","emoji":"🪔"},{"cls":1,"path":"class-1/helper-town-express","title":"Helper Town Express","ch":10,"topic":"work","emoji":"🛺"},{"cls":3,"path":"class-3/bubbly-healthy-island-3d","title":"Bubbly's Healthy Happy Island 3D","ch":9,"topic":"health","emoji":"🫧"},{"cls":3,"path":"class-3/birbal-crow-count","title":"Birbal's Crow Count","ch":0,"topic":"hund","emoji":"🐦"},{"cls":6,"path":"class-6/bharat-ki-yatra-3d","title":"Bharat ki Yatra 3D","ch":9,"topic":"sep","emoji":"🚂"},{"cls":6,"path":"class-6/boondi-water-journey-3d","title":"Boondi's Water Journey 3D","ch":8,"topic":"water","emoji":"💧"},{"cls":6,"path":"class-6/taapu-temperature-trek","title":"Taapu's Temperature Trek","ch":7,"topic":"temp","emoji":"🌡️"},{"cls":8,"path":"class-8/microverse","title":"Microverse: Agents of the Invisible World","ch":2,"topicText":"The Invisible Living World: Beyond Our Naked Eye","emoji":"🦠"},{"cls":9,"path":"class-9/newton-games-3d","title":"Newton Games 3D","ch":6,"topic":"force","emoji":"🏆"},{"cls":9,"path":"class-9/atom-lab-quest-3d","title":"Atom Lab Quest 3D","ch":9,"topic":"atom","emoji":"⚛️"},{"cls":9,"path":"class-9/earth-system-quest-3d","title":"Earth System Quest 3D","ch":13,"topic":"earth","emoji":"🌍"},{"cls":9,"path":"class-9/physics-frontier","title":"Physics Frontier","ch":0,"topic":"phys","emoji":"🏙️","files":["three.min.js","vendor.js","game.js","models/soldier.js","models/michelle.js","models/xbot.js","textures/waternormals.jpg"]},{"cls":10,"path":"class-10/reaction-express-3d","title":"Reaction Express 3D","ch":1,"topic":"react","emoji":"🚂"},{"cls":10,"path":"class-10/ph-rainbow-isles-3d","title":"pH Rainbow Isles 3D","ch":2,"topic":"acid","emoji":"🌈"},{"cls":10,"path":"class-10/metal-mountain-mine-3d","title":"Metal Mountain Mine 3D","ch":3,"topic":"metals","emoji":"⛏️"},{"cls":10,"path":"class-10/life-engine-3d","title":"Life Engine 3D","ch":5,"topic":"life","emoji":"🫁"},{"cls":10,"path":"class-10/generation-spiral-3d","title":"Generation Spiral 3D","ch":7,"topic":"repro","emoji":"🌸"},{"cls":10,"path":"class-10/pea-code-garden-3d","title":"Pea Code Garden 3D","ch":8,"topic":"hered","emoji":"🫛"},{"cls":10,"path":"class-10/lumina-lighthouse-3d","title":"Lumina Lighthouse 3D","ch":9,"topic":"light","emoji":"🗼"},{"cls":10,"path":"class-10/iris-arch-3d","title":"Iris Arch 3D","ch":10,"topic":"eye","emoji":"👁️"},{"cls":10,"path":"class-10/little-green-planet-3d","title":"Little Green Planet 3D","ch":13,"topic":"env","emoji":"🌳"},{"cls":10,"path":"class-10/litmus-lab","title":"Litmus Lab","ch":2,"topic":"acid","emoji":"🧪"},{"cls":10,"path":"class-10/carbon-citadel-3d","title":"Carbon Citadel 3D","ch":4,"topic":"carbon","emoji":"🏰"},{"cls":10,"path":"class-10/synapse-voyager","title":"Synapse Voyager","ch":6,"topic":"control","emoji":"🧠"},{"cls":10,"path":"class-10/neuroatlas-3d","title":"NeuroAtlas 3D","ch":6,"topic":"control","emoji":"🧬"},{"cls":10,"path":"class-10/volt-city-3d","title":"Volt City 3D","ch":11,"topic":"elec","emoji":"⚡"},{"cls":10,"path":"class-10/magnet-quest-3d","title":"Magnet Quest 3D","ch":13,"topic":"magnet","emoji":"🧲"},{"cls":10,"path":"class-10/magnet-heredity-quiz","title":"Magnet & Heredity MCQ Quiz","ch":0,"topic":"quiz","emoji":"📝"},{"cls":0,"fun":true,"path":"fun/india-run","title":"INDIA RUN: Legends of Bharat","topicText":"15 Indian cities, monuments, festivals and multiplayer","emoji":"🏃"},{"cls":0,"fun":true,"path":"fun/turbo-horizon-bharat","title":"Turbo Horizon: Bharat Edition","topic":"race","emoji":"🏎️","files":["../../vendor/three-r128/three.min.js","../../vendor/three-r128/postprocessing/EffectComposer.js","../../vendor/three-r128/postprocessing/RenderPass.js","../../vendor/three-r128/postprocessing/ShaderPass.js","../../vendor/three-r128/postprocessing/UnrealBloomPass.js","../../vendor/three-r128/shaders/CopyShader.js","../../vendor/three-r128/shaders/GammaCorrectionShader.js","../../vendor/three-r128/shaders/LuminosityHighPassShader.js"]},{"cls":0,"fun":true,"path":"fun/typenova-typing-trainer","title":"TypeNova — Typing Trainer","topic":"type","emoji":"⌨️"},{"cls":0,"fun":true,"path":"fun/hanami-koi-pond","title":"Hanami Koi Pond","topic":"koi","emoji":"🎏","files":["../../vendor/three-r128/three.min.js"]},{"cls":0,"app":true,"path":"apps/ai-crop-doctor-pro","title":"AI Crop Doctor Pro","topic":"crop","emoji":"🌿"},{"cls":0,"app":true,"path":"apps/ai-crop-doctor-3-languages","title":"AI Crop Doctor (English · हिन्दी · ગુજરાતી)","topic":"crop","emoji":"🌾"},{"cls":0,"app":true,"path":"apps/ai-crop-doctor-web","title":"AI Crop Doctor Web","topic":"crop","emoji":"🍃"},{"cls":0,"app":true,"path":"apps/ai-crop-doctor-gujarati","title":"AI Crop Doctor (ગુજરાતી · English)","topic":"crop","emoji":"🌱"},{"cls":0,"app":true,"path":"apps/career-genius","title":"Career Genius","topic":"career","emoji":"🎓"},{"cls":0,"app":true,"path":"apps/trainable-bot-studio","title":"Trainable Bot Studio","topic":"bot","emoji":"🤖"},{"cls":0,"app":true,"path":"apps/eduverse-ai-bot","title":"Eduverse AI Bot (Telegram)","topic":"tg","emoji":"💬"}];
let GZ_LABS=[{"title":"Saurabh Eduverse Laboratory","url":"lab/index.html","emoji":"🔬"},{"title":"3D Biology Discovery Lab","url":"lab/bio/index.html#/","emoji":"🫀"},{"title":"Chemistry Lab — Test tubes, Salt analysis & Titration","url":"lab/chemlab/index.html","emoji":"⚗️"},{"title":"Periodic Table 3D","url":"lab/ptable/index.html","emoji":"🧪"}];
if(Array.isArray(window.EDU_GAMES)&&window.EDU_GAMES.length)GZ_GAMES=window.EDU_GAMES;if(Array.isArray(window.EDU_LABS)&&window.EDU_LABS.length)GZ_LABS=window.EDU_LABS;
const GZ_TOPICS={"en":{"react":"Chemical Reactions and Equations","metals":"Metals and Non-metals","life":"Life Processes","repro":"How do Organisms Reproduce?","hered":"Heredity","light":"Light – Reflection and Refraction","eye":"The Human Eye and the Colourful World","env":"Our Environment","crop":"Find crop disease from a leaf photo","career":"Career guidance with a PDF report","bot":"Teach your own chatbot","tg":"Ask science doubts on Telegram","fest":"Let's Celebrate","work":"People at Work","health":"Staying Healthy and Happy","hund":"House of Hundreds","race":"Racing across India","type":"Typing speed","koi":"Relax at the koi pond","sep":"Methods of Separation in Everyday Life","water":"A Journey through States of Water","temp":"Temperature and its Measurement","atom":"Atomic Foundations of Matter","force":"How Forces Affect Motion","earth":"Earth as a System","phys":"Motion, Force and Energy","acid":"Acids, Bases and Salts","carbon":"Carbon and its Compounds","magnet":"Magnetic Effects of Electric Current","control":"Control and Coordination","elec":"Electricity","quiz":"Magnetism and Heredity"},"hi":{"react":"रासायनिक अभिक्रियाएँ एवं समीकरण","metals":"धातु एवं अधातु","life":"जैव प्रक्रम","repro":"जीव जनन कैसे करते हैं?","hered":"आनुवंशिकता","light":"प्रकाश – परावर्तन तथा अपवर्तन","eye":"मानव नेत्र तथा रंगबिरंगा संसार","env":"हमारा पर्यावरण","crop":"पत्ती की फ़ोटो से फसल का रोग पहचानें","career":"PDF रिपोर्ट के साथ करियर मार्गदर्शन","bot":"अपना खुद का चैटबॉट सिखाएँ","tg":"Telegram पर विज्ञान के सवाल पूछें","fest":"आओ त्योहार मनाएँ","work":"काम करने वाले लोग","health":"स्वस्थ और खुश रहना","hund":"सैकड़ों का घर","race":"भारत भर में रेस","type":"टाइपिंग की गति","koi":"कोई तालाब पर आराम","sep":"दैनिक जीवन में पृथक्करण की विधियाँ","water":"जल की अवस्थाओं की यात्रा","temp":"तापमान और उसका मापन","atom":"पदार्थ की परमाणु नींव","force":"बल गति को कैसे प्रभावित करते हैं","earth":"पृथ्वी एक तंत्र के रूप में","phys":"गति, बल और ऊर्जा","acid":"अम्ल, क्षारक और लवण","carbon":"कार्बन और उसके यौगिक","magnet":"विद्युत धारा के चुंबकीय प्रभाव","control":"नियंत्रण एवं समन्वय","elec":"विद्युत","quiz":"चुंबकत्व और आनुवंशिकता"},"gu":{"react":"રાસાયણિક પ્રક્રિયાઓ અને સમીકરણો","metals":"ધાતુઓ અને અધાતુઓ","life":"જૈવિક ક્રિયાઓ","repro":"સજીવો કેવી રીતે પ્રજનન કરે છે?","hered":"આનુવંશિકતા","light":"પ્રકાશ – પરાવર્તન અને વક્રીભવન","eye":"માનવ આંખ અને રંગબેરંગી દુનિયા","env":"આપણું પર્યાવરણ","crop":"પાનના ફોટા પરથી પાકનો રોગ ઓળખો","career":"PDF રિપોર્ટ સાથે કારકિર્દી માર્ગદર્શન","bot":"તમારો પોતાનો ચેટબોટ શીખવો","tg":"Telegram પર વિજ્ઞાનના પ્રશ્નો પૂછો","fest":"ચાલો તહેવાર ઉજવીએ","work":"કામ કરતા લોકો","health":"સ્વસ્થ અને ખુશ રહેવું","hund":"સેંકડાનું ઘર","race":"ભારતભરમાં રેસ","type":"ટાઇપિંગ ઝડપ","koi":"કોઈ તળાવ પાસે આરામ","sep":"રોજિંદા જીવનમાં અલગીકરણની પદ્ધતિઓ","water":"પાણીની અવસ્થાઓની સફર","temp":"તાપમાન અને તેનું માપન","atom":"દ્રવ્યનો પરમાણુ આધાર","force":"બળ ગતિને કેવી રીતે અસર કરે છે","earth":"પૃથ્વી એક તંત્ર તરીકે","phys":"ગતિ, બળ અને ઊર્જા","acid":"ઍસિડ, બેઇઝ અને ક્ષાર","carbon":"કાર્બન અને તેનાં સંયોજનો","magnet":"વિદ્યુતપ્રવાહની ચુંબકીય અસરો","control":"નિયંત્રણ અને સંકલન","elec":"વિદ્યુત","quiz":"ચુંબકત્વ અને આનુવંશિકતા"}};

/* ================= GAME ZONE =================
   Plays the Eduverse Lab games (copied into /games on this site) class-wise.
   Each game opens inside the site exactly as published, with Back / Fullscreen / New tab. */
const GZ_BASE='games/';
Object.assign(T.en,{games:'Game Zone'});if(T.hi)T.hi.games='गेम ज़ोन';if(T.gu)T.gu.games='ગેમ ઝોન';
const GZT={en:{title:'Game Zone',sub:'Learning games from Class 1 to 12 — tap a game to play',all:'All',cls:'Class',ch:'Chapter',fun:'Fun & Skills',apps:'Projects & Apps',labs:'3D Labs',play:'▶ Play',back:'← Back',full:'⛶ Full screen',tab:'↗ New tab',none:'No games for this class yet. More games are coming soon!',search:'Search games…',count:'games',labNote:'These 3D labs open on the Eduverse Lab site.',open:'Open'},
 hi:{title:'गेम ज़ोन',sub:'कक्षा 1 से 10 तक के विज्ञान खेल — खेलने के लिए किसी खेल पर दबाइए',all:'सभी',cls:'कक्षा',ch:'अध्याय',fun:'मज़ा और कौशल',apps:'प्रोजेक्ट और ऐप',labs:'3D प्रयोगशाला',play:'▶ खेलें',back:'← वापस',full:'⛶ पूरी स्क्रीन',tab:'↗ नया टैब',none:'इस कक्षा के खेल अभी नहीं हैं। जल्द ही और खेल आएँगे!',search:'खेल खोजें…',count:'खेल',labNote:'ये 3D प्रयोगशालाएँ Eduverse Lab साइट पर खुलती हैं।',open:'खोलें'},
 gu:{title:'ગેમ ઝોન',sub:'ધોરણ 1 થી 10 ની વિજ્ઞાન રમતો — રમવા માટે કોઈ રમત પર દબાવો',all:'બધી',cls:'ધોરણ',ch:'પ્રકરણ',fun:'મજા અને કૌશલ્ય',apps:'પ્રોજેક્ટ અને ઍપ',labs:'3D પ્રયોગશાળા',play:'▶ રમો',back:'← પાછા',full:'⛶ પૂર્ણ સ્ક્રીન',tab:'↗ નવું ટૅબ',none:'આ ધોરણની રમતો હજુ નથી. જલદી વધુ રમતો આવશે!',search:'રમતો શોધો…',count:'રમતો',labNote:'આ 3D પ્રયોગશાળાઓ Eduverse Lab સાઇટ પર ખૂલે છે.',open:'ખોલો'}};
const gzL=()=>{const l=store.get('lang','en');return GZT[l]?l:'en'};const gzt=k=>GZT[gzL()][k]||GZT.en[k];
const GZ={f:'all',q:''};
function gzTopic(g){if(g.topicText)return g.topicText;const l=gzL();return (GZ_TOPICS[l]&&GZ_TOPICS[l][g.topic])||(GZ_TOPICS.en[g.topic]||'')}
function gzFilters(){const cls=[...new Set(GZ_GAMES.filter(g=>g.cls).map(g=>g.cls))].sort((a,b)=>a-b);
 const f=[['all',gzt('all')]];for(let c=1;c<=12;c++)f.push(['c'+c,gzt('cls')+' '+c+(cls.includes(c)?'':'')]);f.push(['fun','🎉 '+gzt('fun')],['apps','🧩 '+gzt('apps')],['labs','🔬 '+gzt('labs')]);return f}
function gzList(){const q=GZ.q.trim().toLowerCase();return GZ_GAMES.filter(g=>{
 if(GZ.f==='fun'&&!g.fun)return false;if(GZ.f==='apps'&&!g.app)return false;if(GZ.f.startsWith('c')&&g.cls!==+GZ.f.slice(1))return false;
 if(q&&!(g.title+' '+gzTopic(g)).toLowerCase().includes(q))return false;return true})}
function gzCard(g,i){const meta=g.cls?`${gzt('cls')} ${g.cls}${g.ch?' · '+gzt('ch')+' '+g.ch:''}`:(g.fun?gzt('fun'):gzt('apps'));
 return `<button class="gzc" onclick="gzPlay(${i})"><div class="gzi"><img loading="lazy" src="${GZ_BASE+g.path}/thumbnail.webp" alt="" onerror="this.remove()"><span>${g.emoji||'🎮'}</span></div>
 <div class="gzb"><small>${esc(meta)}</small><b>${esc(g.title)}</b><p>${esc(gzTopic(g))}</p><em>${esc(gzt('play'))}</em></div></button>`}
V.gamesGrid=()=>{const fl=gzFilters();let body;
 if(GZ.f==='labs')body=`<p class="dim small">${esc(gzt('labNote'))}</p><div class="gzg">${GZ_LABS.map((l,i)=>`<button class="gzc" onclick="gzLab(${i})"><div class="gzi"><span>${l.emoji}</span></div><div class="gzb"><b>${esc(l.title)}</b><em>${esc(gzt("play"))}</em></div></button>`).join('')}</div>`;
 else{const L=gzList();body=L.length?`<p class="dim small">${L.length} ${esc(gzt('count'))}</p><div class="gzg">${L.map(g=>gzCard(g,GZ_GAMES.indexOf(g))).join('')}</div>`:`<div class="card"><p>🛠️ ${esc(gzt('none'))}</p></div>`}
 return `<div class="gzhead"><h2>🎮 ${esc(gzt('title'))}</h2><p>${esc(gzt('sub'))}</p></div>
 <input class="gzs" type="search" placeholder="${esc(gzt('search'))}" value="${esc(GZ.q)}" oninput="GZ.q=this.value;gzRefresh()">
 <div class="gzf">${fl.map(([k,v])=>{const n=k.startsWith('c')?GZ_GAMES.filter(g=>g.cls===+k.slice(1)).length:null;return `<button class="${GZ.f===k?'on':''}${n===0?' em':''}" onclick="GZ.f='${k}';render()">${esc(v)}${n?` <i>${n}</i>`:''}</button>`}).join('')}</div>
 <div id="gzbody">${body}</div>`};
function gzRefresh(){const b=document.getElementById('gzbody');if(!b)return;const L=gzList();b.innerHTML=L.length?`<p class="dim small">${L.length} ${esc(gzt('count'))}</p><div class="gzg">${L.map(g=>gzCard(g,GZ_GAMES.indexOf(g))).join('')}</div>`:`<div class="card"><p>🛠️ ${esc(gzt('none'))}</p></div>`}
function gzPlay(i,ext){const g=ext||GZ_GAMES[i];if(!g)return;const url=ext?ext.url:GZ_BASE+g.path+'/index.html';gzClose();
 const d=document.createElement('div');d.id='gzplay';d.innerHTML=`<div class="gzbar"><button onclick="gzClose()">${esc(gzt('back'))}</button><b>${g.emoji||'🎮'} ${esc(g.title)}</b><button onclick="gzFull()">${esc(gzt('full'))}</button><a href="${url}" target="_blank" rel="noopener">${esc(gzt('tab'))}</a></div>
 <iframe src="${url}" title="${esc(g.title)}" allow="fullscreen; autoplay; camera; microphone; gamepad; accelerometer; gyroscope; xr-spatial-tracking; clipboard-write; web-share" allowfullscreen></iframe>`;
 document.body.appendChild(d);document.body.style.overflow='hidden';try{history.pushState({gz:1},'')}catch(e){}}
function gzLab(i){const l=GZ_LABS[i];if(!l)return;gzPlay(-1,{title:l.title,emoji:l.emoji,url:l.url})}
function gzClose(){const d=document.getElementById('gzplay');if(d){d.remove();document.body.style.overflow=''}}
function gzFull(){const d=document.getElementById('gzplay');if(!d)return;const el=d.querySelector('iframe');(el.requestFullscreen||el.webkitRequestFullscreen||function(){}).call(el)}
window.addEventListener('popstate',()=>{if(document.getElementById('gzplay'))gzClose()});
/* Game Zone shows the Eduverse Lab games page itself, so it looks exactly the same */
V.games=()=>`<iframe class="gzframe" src="${GZ_BASE}index.html" title="Game Zone" allow="fullscreen; autoplay; camera; microphone; gamepad; accelerometer; gyroscope; xr-spatial-tracking; clipboard-write; web-share" allowfullscreen></iframe>`;
NAV.splice(NAV.findIndex(n=>n[0]==='live')+1,0,['games','🕹️']);
document.head.insertAdjacentHTML('beforeend',`<style>
.gzhead{background:linear-gradient(135deg,#2563eb,#7c3aed 60%,#db2777);color:#fff;border-radius:22px;padding:18px 20px;margin:6px 0 12px;box-shadow:0 10px 30px rgba(79,70,229,.25)}
.gzhead h2{margin:0 0 4px;color:#fff}.gzhead p{margin:0;opacity:.92}
.gzs{width:100%;padding:12px 14px;border-radius:14px;border:2px solid #dbeafe;font-size:16px;margin-bottom:10px}
.gzf{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:none}.gzf::-webkit-scrollbar{display:none}
.gzf button{flex:0 0 auto;border:2px solid #dbeafe;background:#fff;color:#1e3a8a;border-radius:999px;padding:8px 14px;font-weight:700;cursor:pointer}
.gzf button.on{background:#2563eb;border-color:#2563eb;color:#fff}.gzf button.em{opacity:.55}.gzf i{font-style:normal;background:#fde68a;color:#78350f;border-radius:999px;padding:0 7px;margin-left:4px;font-size:12px}
.gzg{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.gzc{display:flex;flex-direction:column;text-align:left;border:0;padding:0;border-radius:18px;overflow:hidden;background:#fff;box-shadow:0 6px 20px rgba(15,23,42,.10);cursor:pointer;color:inherit;text-decoration:none;transition:transform .15s}
.gzc:hover{transform:translateY(-3px)}
.gzi{position:relative;aspect-ratio:16/10;background:linear-gradient(135deg,#0ea5e9,#6366f1);display:grid;place-items:center}
.gzi img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.gzi span{font-size:48px}
.gzb{padding:10px 12px 12px;display:flex;flex-direction:column;gap:3px}.gzb small{color:#2563eb;font-weight:700}.gzb b{font-size:16px;color:#0f172a}
.gzb p{margin:0;font-size:13px;color:#475569}.gzb em{font-style:normal;margin-top:6px;align-self:flex-start;background:#16a34a;color:#fff;border-radius:10px;padding:6px 12px;font-weight:700}
.wrap:has(.gzframe),#app:has(.gzframe){padding:0!important;max-width:none!important;margin:0 auto!important}
.gzframe{display:block;width:100%;height:calc(100dvh - var(--gzh,150px));border:0;background:#060b18}
#gzplay{position:fixed;inset:0;z-index:9999;background:#000;display:flex;flex-direction:column}
.gzbar{display:flex;align-items:center;gap:8px;padding:8px;background:#0f172a;color:#fff}
.gzbar b{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.gzbar button,.gzbar a{background:#1e293b;color:#fff;border:1px solid #334155;border-radius:10px;padding:7px 10px;font-weight:700;text-decoration:none;font-size:13px;cursor:pointer;white-space:nowrap}
#gzplay iframe{flex:1;width:100%;border:0;background:#000}
[data-theme=dark] .gzc{background:#1e293b}[data-theme=dark] .gzb b{color:#f1f5f9}[data-theme=dark] .gzb p{color:#cbd5e1}[data-theme=dark] .gzf button:not(.on){background:#1e293b;color:#e2e8f0;border-color:#334155}
@media(max-width:520px){.gzg{grid-template-columns:1fr 1fr;gap:10px}.gzb b{font-size:14px}.gzb p{display:none}.gzbar button:nth-of-type(2){display:none}}
</style>`);
{const _gzR=render;render=function(){_gzR.apply(this,arguments);const f=document.querySelector('.gzframe');if(!f)return;
 const fit=()=>{const top=f.getBoundingClientRect().top+window.scrollY;const bn=document.getElementById('bnav');const bh=bn&&getComputedStyle(bn).display!=='none'?bn.offsetHeight:0;f.style.height=Math.max(320,window.innerHeight-top-bh)+'px'};
 fit();window.scrollTo(0,0);if(!window._gzFit){window._gzFit=1;window.addEventListener('resize',()=>{if(document.querySelector('.gzframe'))fit()})}}}

/* ================= INSTALLABLE APP (PWA) =================
   Lets students install Saurabh Eduverse like an app (home-screen icon, full screen, works offline after first use). */
const PWA={ev:null,standalone:matchMedia('(display-mode: standalone)').matches||navigator.standalone===true};
const PWAT={en:{t:'Install the Saurabh Eduverse app',d:'Opens full screen from your home screen, loads faster and works offline after first use.',b:'📲 Install app',ios:'On iPhone/iPad: tap the Share button ⬆️ in Safari, then “Add to Home Screen”.',other:'Open the browser menu ⋮ and choose “Install app” or “Add to Home screen”.',done:'✅ App installed! Find “Eduverse” on your home screen.',later:'Not now'},
 hi:{t:'Saurabh Eduverse ऐप इंस्टॉल करें',d:'होम स्क्रीन से पूरी स्क्रीन में खुलेगा, तेज़ चलेगा और एक बार खोलने के बाद बिना इंटरनेट भी चलेगा।',b:'📲 ऐप इंस्टॉल करें',ios:'iPhone/iPad पर: Safari में शेयर बटन ⬆️ दबाइए, फिर “Add to Home Screen”।',other:'ब्राउज़र का मेनू ⋮ खोलिए और “Install app” या “Add to Home screen” चुनिए।',done:'✅ ऐप इंस्टॉल हो गया! होम स्क्रीन पर “Eduverse” देखिए।',later:'अभी नहीं'},
 gu:{t:'Saurabh Eduverse ઍપ ઇન્સ્ટૉલ કરો',d:'હોમ સ્ક્રીનથી પૂરી સ્ક્રીનમાં ખૂલશે, ઝડપથી ચાલશે અને એક વાર ખોલ્યા પછી ઇન્ટરનેટ વિના પણ ચાલશે.',b:'📲 ઍપ ઇન્સ્ટૉલ કરો',ios:'iPhone/iPad પર: Safariમાં શેર બટન ⬆️ દબાવો, પછી “Add to Home Screen”.',other:'બ્રાઉઝરનું મેનુ ⋮ ખોલો અને “Install app” અથવા “Add to Home screen” પસંદ કરો.',done:'✅ ઍપ ઇન્સ્ટૉલ થઈ ગઈ! હોમ સ્ક્રીન પર “Eduverse” જુઓ.',later:'હમણાં નહીં'}};
const pwaT=k=>{const l=store.get('lang','en');return (PWAT[l]||PWAT.en)[k]||PWAT.en[k]};
const pwaIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
function pwaBtn(){const b=document.getElementById('appBtn');if(b)b.classList.toggle('hide',PWA.standalone||!(PWA.ev||pwaIOS()))}
function pwaInstall(){if(PWA.ev){PWA.ev.prompt();PWA.ev.userChoice.then(c=>{if(c.outcome==='accepted'){PWA.ev=null;pwaBtn();(typeof toast==='function'?toast(pwaT('done')):alert(pwaT('done')))}}).catch(()=>{});return}
 alert(pwaIOS()?pwaT('ios'):pwaT('other'))}
function pwaCard(){if(PWA.standalone||store.get('pwaHide',0))return '';if(!PWA.ev&&!pwaIOS())return '';
 return `<div class="card pwacard"><img src="app/icons/icon-96.png" alt=""><div><b>${esc(pwaT('t'))}</b><p>${esc(pwaT('d'))}</p><div class="row"><button class="btn" onclick="pwaInstall()">${esc(pwaT('b'))}</button><button class="btn ghost" onclick="store.set('pwaHide',1);render()">${esc(pwaT('later'))}</button></div></div></div>`}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();PWA.ev=e;pwaBtn();if(view==='home')render()});
window.addEventListener('appinstalled',()=>{PWA.ev=null;PWA.standalone=true;pwaBtn()});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
{const _h=V.home;V.home=function(){return pwaCard()+_h.apply(this,arguments)}}
{const p=new URLSearchParams(location.search).get('go');if(p&&V[p])setTimeout(()=>go(p),0)}
setTimeout(pwaBtn,0);
document.head.insertAdjacentHTML('beforeend',`<style>
.pwacard{display:flex;gap:14px;align-items:center;background:linear-gradient(135deg,#eff6ff,#f5f3ff);border:2px solid #bfdbfe}
.pwacard img{width:64px;height:64px;border-radius:16px;flex:0 0 auto;box-shadow:0 6px 16px rgba(37,99,235,.25)}
.pwacard b{font-size:17px}.pwacard p{margin:4px 0 10px;color:var(--dim)}.pwacard .row{display:flex;gap:8px;flex-wrap:wrap}
[data-theme=dark] .pwacard{background:linear-gradient(135deg,#0f1f3d,#1e1b4b);border-color:#1e3a8a}
@media(display-mode:standalone){body{padding-top:env(safe-area-inset-top)}}
</style>`);

/* ===== GK CHALLENGE: topic picker + adaptive difficulty (easy → standard → hard) =====
   Original questions on stable, well-established facts. Correct option is listed first;
   options are shuffled at play time. Each item: [level 0/1/2, question, [options], explanation, reference] */
const GK=[
{id:'his',ic:'🏛️',n:'Indian History',c:['#F59E0B','#EA580C'],q:[
[0,'Who was the first Prime Minister of independent India?',['Jawaharlal Nehru','Sardar Vallabhbhai Patel','Dr Rajendra Prasad','Lal Bahadur Shastri'],'Nehru took office on 15 August 1947 and served until 1964.','Modern Indian history'],
[0,'Gandhiji\'s Dandi March of 1930 was a protest against the tax on…',['Salt','Tea','Cotton','Indigo'],'The Salt March went from Sabarmati Ashram to Dandi in Gujarat.','Civil Disobedience Movement, 1930'],
[0,'Which Mughal emperor built the Taj Mahal?',['Shah Jahan','Akbar','Babur','Aurangzeb'],'Shah Jahan built it in Agra in memory of Mumtaz Mahal.','Mughal history'],
[0,'In which year did India become independent?',['1947','1950','1942','1857'],'India became independent on 15 August 1947.','Indian Independence Act, 1947'],
[1,'The Battle of Plassey was fought in…',['1757','1764','1857','1526'],'Robert Clive defeated Nawab Siraj-ud-Daulah of Bengal.','British expansion in India'],
[1,'Who founded the Maurya Empire?',['Chandragupta Maurya','Ashoka','Bindusara','Harshavardhana'],'Chandragupta Maurya founded it around 321 BCE with Chanakya\'s guidance.','Ancient Indian history'],
[1,'The Jallianwala Bagh massacre (1919) took place in…',['Amritsar','Lahore','Delhi','Lucknow'],'General Dyer ordered firing on a peaceful gathering on 13 April 1919.','Indian national movement'],
[1,'The Indian National Congress was founded in…',['1885','1905','1919','1857'],'Its first session was held in Bombay in December 1885.','Indian national movement'],
[2,'Which Harappan site is known for its ancient dockyard?',['Lothal','Mohenjo-daro','Harappa','Kalibangan'],'Lothal, in Gujarat, had a brick dockyard linked to trade.','Indus Valley (Harappan) Civilisation'],
[2,'The Permanent Settlement of 1793 was introduced by…',['Lord Cornwallis','Lord Dalhousie','Lord Curzon','Warren Hastings'],'It fixed land revenue permanently with zamindars in Bengal.','British land revenue systems'],
[2,'Who wrote "Gita Rahasya" while imprisoned in Mandalay?',['Bal Gangadhar Tilak','Gopal Krishna Gokhale','Lala Lajpat Rai','Aurobindo Ghosh'],'Tilak wrote it during his imprisonment in Mandalay (Burma).','Indian national movement'],
[2,'The "Doctrine of Lapse" is associated with…',['Lord Dalhousie','Lord Wellesley','Lord Ripon','Lord Canning'],'Dalhousie annexed states like Satara and Jhansi under this policy.','British expansion in India']]},
{id:'geo',ic:'🗺️',n:'Geography',c:['#22C55E','#0D9488'],q:[
[0,'Which is the largest ocean on Earth?',['Pacific Ocean','Atlantic Ocean','Indian Ocean','Arctic Ocean'],'The Pacific covers about one-third of Earth\'s surface.','World geography'],
[0,'How many continents are there?',['7','5','6','8'],'Asia, Africa, North America, South America, Antarctica, Europe and Australia.','World geography'],
[0,'Which is the largest continent?',['Asia','Africa','Europe','North America'],'Asia is the largest by both area and population.','World geography'],
[0,'Which Indian state has the longest coastline?',['Gujarat','Tamil Nadu','Maharashtra','Kerala'],'Gujarat\'s coastline is the longest of any Indian state.','Geography of India'],
[1,'The Tropic of Cancer passes through how many Indian states?',['8','6','10','7'],'Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura and Mizoram.','Geography of India'],
[1,'The Sundarbans delta is formed mainly by which rivers?',['Ganga and Brahmaputra','Godavari and Krishna','Indus and Sutlej','Narmada and Tapi'],'It is one of the largest mangrove deltas in the world.','Geography of India'],
[1,'Which line marks the border between India and Pakistan?',['Radcliffe Line','McMahon Line','Durand Line','Maginot Line'],'Drawn by Sir Cyril Radcliffe in 1947.','Political geography'],
[1,'The Palk Strait separates India from…',['Sri Lanka','Maldives','Myanmar','Bangladesh'],'It lies between Tamil Nadu and northern Sri Lanka.','Geography of India'],
[2,'India\'s Standard Meridian (82°30′E) passes near which city?',['Mirzapur','Nagpur','Bhopal','Ujjain'],'Indian Standard Time is based on this meridian near Mirzapur, Uttar Pradesh.','Geography of India – time zones'],
[2,'Which is usually cited as India\'s largest freshwater lake?',['Wular Lake','Dal Lake','Chilika Lake','Loktak Lake'],'Wular is in Jammu & Kashmir; Chilika is a brackish lagoon.','Geography of India'],
[2,'The Deccan Traps are made mainly of which rock?',['Basalt','Granite','Limestone','Sandstone'],'They formed from huge lava flows millions of years ago.','Physical geography of India'],
[2,'Which river is known as the "Sorrow of Bihar"?',['Kosi','Gandak','Son','Damodar'],'The Kosi often changes course and causes floods.','Geography of India – rivers']]},
{id:'pol',ic:'⚖️',n:'Constitution & Polity',c:['#6366F1','#4338CA'],q:[
[0,'The Constitution of India came into force on…',['26 January 1950','15 August 1947','26 November 1949','2 October 1950'],'It was adopted on 26 Nov 1949 and came into force on 26 Jan 1950 (Republic Day).','Constitution of India'],
[0,'Who is called the chief architect of the Indian Constitution?',['Dr B. R. Ambedkar','Mahatma Gandhi','Jawaharlal Nehru','Dr Rajendra Prasad'],'He chaired the Drafting Committee.','Constituent Assembly'],
[0,'What is the minimum voting age in India?',['18 years','21 years','16 years','25 years'],'Lowered from 21 to 18 by the 61st Amendment (1988).','Constitution of India, Article 326'],
[0,'Who is the head of the Indian state?',['The President','The Prime Minister','The Chief Justice','The Speaker'],'The President is the constitutional head; the PM heads the government.','Constitution of India, Article 52'],
[1,'Which Article abolishes untouchability?',['Article 17','Article 14','Article 21','Article 32'],'Article 17 abolishes untouchability and forbids its practice.','Constitution of India, Article 17'],
[1,'Free and compulsory education for children aged 6–14 is a right under…',['Article 21A','Article 19','Article 45','Article 51A'],'Added by the 86th Amendment (2002).','Constitution of India, Article 21A'],
[1,'Who appoints the Governor of a state?',['The President','The Chief Minister','The Prime Minister','The Chief Justice of India'],'Governors are appointed by the President.','Constitution of India, Article 155'],
[1,'What is the maximum strength of the Rajya Sabha?',['250','545','238','552'],'Up to 238 elected members plus 12 nominated by the President.','Constitution of India, Article 80'],
[2,'Under which Article can citizens move the Supreme Court for enforcement of Fundamental Rights?',['Article 32','Article 226','Article 19','Article 368'],'Dr Ambedkar called Article 32 the "heart and soul" of the Constitution.','Constitution of India, Article 32'],
[2,'The idea of Directive Principles of State Policy was borrowed from the constitution of…',['Ireland','USA','UK','Canada'],'The DPSPs (Part IV) were inspired by the Irish Constitution.','Sources of the Indian Constitution'],
[2,'Which Schedule lists the official languages recognised by the Constitution?',['Eighth Schedule','Seventh Schedule','Tenth Schedule','Sixth Schedule'],'It currently lists 22 languages.','Constitution of India, Eighth Schedule'],
[2,'How many Fundamental Duties are there in the Constitution?',['11','10','12','9'],'Ten were added in 1976; the 11th (education of children) in 2002.','Constitution of India, Article 51A']]},
{id:'sci',ic:'🔬',n:'Science in Daily Life',c:['#0EA5E9','#2563EB'],q:[
[0,'Which gas do plants take in for photosynthesis?',['Carbon dioxide','Oxygen','Nitrogen','Hydrogen'],'Plants use CO₂, water and sunlight to make food and release oxygen.','NCERT Science – Nutrition in plants'],
[0,'At sea level, pure water boils at…',['100 °C','90 °C','50 °C','212 °C'],'100 °C equals 212 °F; the question asks in Celsius.','NCERT Science – Heat'],
[0,'Our skin makes which vitamin in sunlight?',['Vitamin D','Vitamin C','Vitamin A','Vitamin K'],'Vitamin D helps the body absorb calcium for strong bones.','NCERT Science – Components of food'],
[0,'Which organ pumps blood around the body?',['Heart','Lungs','Liver','Kidney'],'The heart is a muscular pump with four chambers.','NCERT Science – Transportation in animals'],
[1,'What is the chemical name of baking soda?',['Sodium hydrogen carbonate','Sodium chloride','Calcium carbonate','Sodium hydroxide'],'NaHCO₃ releases CO₂ when heated, making cakes soft.','NCERT Science – Acids, bases and salts'],
[1,'Why does ice float on water?',['Ice is less dense than water','Ice is heavier than water','Ice contains air only','Water pushes all solids up'],'Water expands when it freezes, so ice has lower density.','NCERT Science – Matter'],
[1,'Which lens is used to correct short-sightedness (myopia)?',['Concave lens','Convex lens','Cylindrical lens','Bifocal lens'],'A concave lens diverges light so the image forms on the retina.','NCERT Science – The human eye'],
[1,'What is the pH of pure water at 25 °C?',['7','0','14','5'],'pH 7 is neutral; below 7 is acidic, above 7 is basic.','NCERT Science – Acids, bases and salts'],
[2,'What is the SI unit of electric charge?',['Coulomb','Ampere','Volt','Ohm'],'One ampere is one coulomb of charge flowing per second.','NCERT Science – Electricity'],
[2,'Which blood group is known as the universal donor for red cells?',['O negative','AB positive','A positive','B negative'],'O-negative red cells lack A, B and Rh antigens.','Biology – Blood groups'],
[2,'A rainbow forms because sunlight is…',['Refracted, dispersed and internally reflected in raindrops','Only reflected by clouds','Absorbed by water vapour','Scattered by dust only'],'Each drop splits white light into colours like a tiny prism.','NCERT Science – Light'],
[2,'Which metal is the best conductor of electricity?',['Silver','Copper','Aluminium','Iron'],'Silver conducts best; copper is used more because it is cheaper.','NCERT Science – Metals and non-metals']]},
{id:'spc',ic:'🚀',n:'Space & Astronomy',c:['#8B5CF6','#312E81'],q:[
[0,'Which planet is called the Red Planet?',['Mars','Jupiter','Venus','Mercury'],'Iron oxide (rust) in its soil gives Mars its red colour.','Solar System'],
[0,'Which is the largest planet in our Solar System?',['Jupiter','Saturn','Earth','Neptune'],'Jupiter is more massive than all other planets combined.','Solar System'],
[0,'Which star is nearest to Earth?',['The Sun','Polaris','Sirius','Alpha Centauri'],'The Sun is a star about 150 million km away.','Solar System'],
[0,'What is the name of India\'s space agency?',['ISRO','NASA','ESA','DRDO'],'The Indian Space Research Organisation was formed in 1969.','ISRO'],
[1,'Chandrayaan-3 landed near which region of the Moon in 2023?',['South pole region','North pole','Equator','Far side centre'],'Vikram lander touched down on 23 August 2023.','ISRO – Chandrayaan-3'],
[1,'About how long does sunlight take to reach Earth?',['About 8 minutes','About 8 seconds','About 1 hour','About 1 day'],'Light travels about 150 million km at 3 × 10⁸ m/s.','Physics – Light'],
[1,'Which planet is famous for its bright rings?',['Saturn','Mars','Mercury','Venus'],'Saturn\'s rings are made of ice and rock pieces.','Solar System'],
[1,'What was the name of India\'s first satellite (1975)?',['Aryabhata','Bhaskara','Rohini','INSAT-1A'],'Named after the ancient Indian mathematician-astronomer.','ISRO history'],
[2,'In which year was India\'s Mars Orbiter Mission (Mangalyaan) launched?',['2013','2008','2016','2019'],'Launched in November 2013, it reached Mars orbit in September 2014.','ISRO – Mars Orbiter Mission'],
[2,'A light-year is a unit of…',['Distance','Time','Speed','Brightness'],'It is the distance light travels in one year.','Astronomy basics'],
[2,'Which is the hottest planet in the Solar System?',['Venus','Mercury','Mars','Jupiter'],'Venus\'s thick CO₂ atmosphere traps heat (greenhouse effect).','Solar System'],
[2,'India\'s Aditya-L1 mission studies…',['The Sun','The Moon','Mars','Comets'],'It observes the Sun from near Lagrange point L1.','ISRO – Aditya-L1']]},
{id:'spt',ic:'🏏',n:'Sports',c:['#EF4444','#B91C1C'],q:[
[0,'How many players does a cricket team have on the field?',['11','9','10','12'],'Each side fields 11 players.','Laws of cricket'],
[0,'How many rings are there in the Olympic symbol?',['5','4','6','7'],'The five rings represent the union of five continents.','Olympic Charter'],
[0,'A shuttlecock is used in which sport?',['Badminton','Tennis','Squash','Table tennis'],'Badminton is played with racquets and a shuttlecock.','Sports basics'],
[0,'How many squares are there on a chessboard?',['64','32','81','100'],'An 8 × 8 board has 64 squares.','Chess basics'],
[1,'India won its first Cricket World Cup in…',['1983','2011','1975','2007'],'Kapil Dev\'s team beat the West Indies at Lord\'s.','Cricket history'],
[1,'Major Dhyan Chand is famous in which sport?',['Hockey','Football','Wrestling','Athletics'],'He won three Olympic golds; India\'s National Sports Day (29 Aug) marks his birthday.','Hockey history'],
[1,'A standard football match lasts…',['90 minutes','60 minutes','80 minutes','100 minutes'],'Two halves of 45 minutes, plus stoppage time.','Laws of the game (football)'],
[1,'The Ranji Trophy is associated with…',['Cricket','Football','Hockey','Kabaddi'],'It is India\'s premier first-class domestic cricket competition.','Indian domestic cricket'],
[2,'Who was the first Indian to win an individual Olympic gold medal?',['Abhinav Bindra','Neeraj Chopra','Milkha Singh','Leander Paes'],'He won the 10 m air rifle event at Beijing 2008.','Olympic history'],
[2,'Neeraj Chopra won Olympic gold at Tokyo 2020 in…',['Javelin throw','Discus throw','Shot put','High jump'],'It was India\'s first Olympic gold in athletics.','Olympic history'],
[2,'The Durand Cup is associated with which sport?',['Football','Cricket','Hockey','Polo'],'It is one of Asia\'s oldest football tournaments, started in 1888.','Indian football history'],
[2,'The term "checkmate" is used in…',['Chess','Carrom','Billiards','Bridge'],'Checkmate means the king is attacked and cannot escape.','Chess basics']]},
{id:'art',ic:'🎨',n:'Art, Culture & Festivals',c:['#EC4899','#9D174D'],q:[
[0,'Diwali is known as the festival of…',['Lights','Colours','Kites','Harvest'],'Homes are lit with diyas and lamps.','Indian festivals'],
[0,'Garba is a famous folk dance of…',['Gujarat','Punjab','Kerala','Assam'],'Garba is performed during Navratri.','Folk dances of India'],
[0,'Which festival is called the festival of colours?',['Holi','Diwali','Onam','Pongal'],'People celebrate spring by playing with colours.','Indian festivals'],
[0,'Bharatanatyam is a classical dance from…',['Tamil Nadu','Odisha','Kerala','Manipur'],'It is one of India\'s oldest classical dance forms.','Classical dances of India'],
[1,'Kathakali is a classical dance-drama from…',['Kerala','Karnataka','Andhra Pradesh','Goa'],'Dancers wear elaborate make-up and costumes.','Classical dances of India'],
[1,'Madhubani painting comes from which state?',['Bihar','Rajasthan','West Bengal','Gujarat'],'A folk art of the Mithila region.','Folk art of India'],
[1,'Who wrote India\'s National Anthem "Jana Gana Mana"?',['Rabindranath Tagore','Bankim Chandra Chattopadhyay','Sarojini Naidu','Muhammad Iqbal'],'Adopted as the National Anthem on 24 January 1950.','National symbols of India'],
[1,'Pongal is a harvest festival mainly celebrated in…',['Tamil Nadu','Punjab','Assam','Gujarat'],'It is celebrated in mid-January.','Indian festivals'],
[2,'The Ajanta Caves are located in which state?',['Maharashtra','Madhya Pradesh','Karnataka','Odisha'],'Famous for Buddhist paintings; a UNESCO World Heritage Site.','Indian art and architecture'],
[2,'Who wrote the national song "Vande Mataram"?',['Bankim Chandra Chattopadhyay','Rabindranath Tagore','Subramania Bharati','Bal Gangadhar Tilak'],'It appeared in his novel "Anandamath".','National symbols of India'],
[2,'Sattriya is a classical dance from…',['Assam','Manipur','Odisha','Kerala'],'It was introduced by the saint Srimanta Sankardev.','Classical dances of India'],
[2,'The Sun Temple at Konark is in which state?',['Odisha','West Bengal','Andhra Pradesh','Gujarat'],'Built in the 13th century, shaped like a giant chariot.','Indian art and architecture']]},
{id:'env',ic:'🌿',n:'Environment & Nature',c:['#84CC16','#15803D'],q:[
[0,'Which gas do we need to breathe in to stay alive?',['Oxygen','Carbon dioxide','Nitrogen','Helium'],'Our cells use oxygen to release energy from food.','NCERT Science – Respiration'],
[0,'The ozone layer protects us from…',['Ultraviolet rays','Rain','Earthquakes','Sound'],'Ozone absorbs most harmful UV radiation from the Sun.','Environmental science'],
[0,'Which of these is a renewable source of energy?',['Solar energy','Coal','Petrol','Natural gas'],'Sunlight will not run out; fossil fuels will.','NCERT Science – Sources of energy'],
[0,'What do the 3 Rs stand for?',['Reduce, Reuse, Recycle','Read, Write, Repeat','Rain, River, Rock','Run, Rest, Relax'],'They help reduce waste.','Environmental education'],
[1,'World Environment Day is observed on…',['5 June','22 April','16 September','5 December'],'Observed every year since 1974.','United Nations Environment Programme'],
[1,'Gir National Park in Gujarat is famous for…',['Asiatic lions','Bengal tigers','One-horned rhinos','Snow leopards'],'Gir is the only natural home of the Asiatic lion.','Wildlife of India'],
[1,'The Chipko Movement was about…',['Protecting trees','Saving rivers','Clean air in cities','Saving tigers'],'Villagers hugged trees to stop them being cut, in the 1970s.','Environmental movements in India'],
[1,'Which gas is the main greenhouse gas from burning fuels?',['Carbon dioxide','Oxygen','Argon','Neon'],'Extra CO₂ traps heat and causes global warming.','Environmental science'],
[2,'Kaziranga National Park is famous for the…',['One-horned rhinoceros','Asiatic lion','Snow leopard','Blackbuck'],'It is in Assam and is a UNESCO World Heritage Site.','Wildlife of India'],
[2,'In which layer of the atmosphere is the ozone layer found?',['Stratosphere','Troposphere','Mesosphere','Thermosphere'],'It lies roughly 15–35 km above Earth\'s surface.','Environmental science'],
[2,'Which region of India is a global biodiversity hotspot?',['Western Ghats','Thar Desert','Deccan Plateau','Indo-Gangetic Plain'],'The Western Ghats are rich in species found nowhere else.','Biodiversity of India'],
[2,'Which colourless, poisonous gas comes from vehicle exhaust?',['Carbon monoxide','Oxygen','Nitrogen','Water vapour'],'CO reduces the blood\'s ability to carry oxygen.','Environmental science – Air pollution']]},
{id:'cmp',ic:'💻',n:'Computers & Technology',c:['#14B8A6','#0F766E'],q:[
[0,'Which part is called the brain of the computer?',['CPU','Monitor','Mouse','Keyboard'],'The Central Processing Unit carries out instructions.','Computer basics'],
[0,'Which of these is an input device?',['Keyboard','Monitor','Printer','Speaker'],'Input devices send data into the computer.','Computer basics'],
[0,'"www" stands for…',['World Wide Web','World Wide Wire','Web World Wide','Wide World Web'],'The web is a system of linked pages on the Internet.','Internet basics'],
[0,'Which shortcut copies selected text?',['Ctrl + C','Ctrl + V','Ctrl + X','Ctrl + Z'],'Ctrl+V pastes, Ctrl+X cuts and Ctrl+Z undoes.','Computer basics'],
[1,'1 byte is equal to…',['8 bits','4 bits','16 bits','10 bits'],'A bit is a single 0 or 1.','Computer basics – Memory units'],
[1,'RAM stands for…',['Random Access Memory','Read Access Memory','Rapid Action Memory','Run All Memory'],'RAM is temporary working memory.','Computer basics – Memory'],
[1,'Which of these is an operating system?',['Linux','Google Chrome','MS Word','Excel'],'Linux, Windows and Android are operating systems.','Computer basics – Software'],
[1,'HTML is used to…',['Build web pages','Edit photos','Send emails only','Store electricity'],'HTML = HyperText Markup Language.','Web technology'],
[2,'Who is called the "father of the computer"?',['Charles Babbage','Alan Turing','Bill Gates','Tim Berners-Lee'],'He designed the Analytical Engine in the 1830s.','History of computing'],
[2,'What is decimal 5 in binary?',['101','110','111','100'],'5 = 4 + 1 = 1×2² + 0×2¹ + 1×2⁰.','Number systems'],
[2,'Who invented the World Wide Web?',['Tim Berners-Lee','Charles Babbage','Steve Jobs','Vint Cerf'],'He proposed it at CERN in 1989.','History of computing'],
[2,'1 kilobyte (KB) is traditionally equal to…',['1024 bytes','100 bytes','512 bytes','2048 bytes'],'Computers use powers of 2: 2¹⁰ = 1024.','Computer basics – Memory units']]},
{id:'inv',ic:'💡',n:'Inventions & Discoveries',c:['#FACC15','#CA8A04'],q:[
[0,'Who invented the telephone?',['Alexander Graham Bell','Thomas Edison','Isaac Newton','James Watt'],'Bell received the patent in 1876.','History of science'],
[0,'Who gave the laws of motion and universal gravitation?',['Isaac Newton','Galileo Galilei','Albert Einstein','Archimedes'],'Published in "Principia" (1687).','NCERT Science – Force and gravitation'],
[0,'Who made the first powered aeroplane flight in 1903?',['The Wright brothers','Thomas Edison','Graham Bell','Nikola Tesla'],'Orville and Wilbur Wright flew at Kitty Hawk, USA.','History of technology'],
[0,'Who developed a long-lasting practical electric light bulb?',['Thomas Edison','Isaac Newton','Galileo','Michael Faraday'],'Edison\'s carbon-filament bulb came in 1879.','History of technology'],
[1,'Who discovered penicillin?',['Alexander Fleming','Louis Pasteur','Edward Jenner','Robert Koch'],'Discovered in 1928; the first widely used antibiotic.','History of medicine'],
[1,'The Raman Effect was discovered by…',['C. V. Raman','Homi Bhabha','J. C. Bose','S. N. Bose'],'He won the Nobel Prize in Physics in 1930; 28 Feb is National Science Day.','History of science in India'],
[1,'Who gave the theory of relativity?',['Albert Einstein','Isaac Newton','Niels Bohr','Marie Curie'],'Special relativity (1905) and general relativity (1915).','History of physics'],
[1,'Who developed the first successful smallpox vaccine?',['Edward Jenner','Louis Pasteur','Alexander Fleming','Jonas Salk'],'Jenner used cowpox in 1796.','History of medicine'],
[2,'Who discovered the electron?',['J. J. Thomson','Ernest Rutherford','James Chadwick','Niels Bohr'],'He found it in 1897 using cathode-ray tubes.','NCERT Science – Structure of the atom'],
[2,'Who arranged elements in a periodic table by atomic mass in 1869?',['Dmitri Mendeleev','John Dalton','Henry Moseley','Antoine Lavoisier'],'He left gaps for elements not yet discovered.','NCERT Science – Periodic classification'],
[2,'Which Indian scientist invented the crescograph to measure plant growth?',['J. C. Bose','C. V. Raman','Meghnad Saha','Srinivasa Ramanujan'],'Bose also pioneered research on radio waves.','History of science in India'],
[2,'Who discovered the neutron?',['James Chadwick','J. J. Thomson','Ernest Rutherford','Enrico Fermi'],'Discovered in 1932.','NCERT Science – Structure of the atom']]},
{id:'ani',ic:'🐯',n:'Animals & Birds',c:['#FB923C','#C2410C'],q:[
[0,'Which is the fastest land animal?',['Cheetah','Lion','Horse','Deer'],'It can reach about 100 km/h in short bursts.','Zoology basics'],
[0,'Which is the largest animal on Earth?',['Blue whale','African elephant','Giraffe','Whale shark'],'Blue whales can be about 30 m long.','Zoology basics'],
[0,'What is the national bird of India?',['Indian peafowl (peacock)','Parrot','Eagle','Sparrow'],'Declared the national bird in 1963.','National symbols of India'],
[0,'Which animal is called the "ship of the desert"?',['Camel','Horse','Donkey','Yak'],'Camels store fat in their humps and can go long without water.','Zoology basics'],
[1,'How many legs does a spider have?',['8','6','10','4'],'Spiders are arachnids, not insects (insects have 6 legs).','Zoology – Arthropods'],
[1,'Which of these birds cannot fly?',['Ostrich','Sparrow','Eagle','Parrot'],'Ostriches are the largest birds and run very fast.','Zoology – Birds'],
[1,'What is a young frog called?',['Tadpole','Cub','Calf','Kid'],'Tadpoles live in water and breathe with gills.','NCERT Science – Reproduction in animals'],
[1,'Which mammal can truly fly?',['Bat','Flying squirrel','Ostrich','Penguin'],'Flying squirrels only glide; bats flap their wings.','Zoology – Mammals'],
[2,'Animals that eat both plants and animals are called…',['Omnivores','Herbivores','Carnivores','Decomposers'],'Bears and crows are examples.','NCERT Science – Food chains'],
[2,'Which land mammal has the longest pregnancy?',['Elephant','Giraffe','Rhinoceros','Horse'],'About 22 months.','Zoology – Mammals'],
[2,'How many hearts does an octopus have?',['3','1','2','4'],'Two pump blood through the gills, one through the body.','Zoology – Molluscs'],
[2,'Fish breathe using…',['Gills','Lungs','Skin only','Spiracles'],'Gills absorb oxygen dissolved in water.','NCERT Science – Respiration in animals']]},
{id:'eco',ic:'💰',n:'Economy & Money',c:['#10B981','#047857'],q:[
[0,'What is the currency of India?',['Indian Rupee','Dollar','Taka','Yen'],'Its symbol is ₹.','Economy basics'],
[0,'Which is India\'s central bank?',['Reserve Bank of India','State Bank of India','Punjab National Bank','Bank of Baroda'],'The RBI was established in 1935.','Reserve Bank of India'],
[0,'Money kept in a savings account earns…',['Interest','Tax','Fine','Rent'],'Banks pay interest to depositors.','Economy basics'],
[0,'GST stands for…',['Goods and Services Tax','General Sales Tax','Government Service Tax','Goods Supply Tax'],'A single indirect tax on goods and services.','Indian economy – Taxation'],
[1,'Where is the headquarters of the Reserve Bank of India?',['Mumbai','New Delhi','Kolkata','Chennai'],'The RBI moved to Mumbai in 1937.','Reserve Bank of India'],
[1,'In which year was the ₹ symbol adopted?',['2010','2000','2016','1991'],'Designed by D. Udaya Kumar.','Indian currency'],
[1,'Inflation means…',['A general rise in prices','A fall in prices','A rise in exports','More holidays'],'With inflation, money buys less over time.','Economics basics'],
[1,'India\'s financial year runs from…',['April to March','January to December','July to June','October to September'],'The Union Budget covers 1 April to 31 March.','Indian economy – Budget'],
[2,'GST was introduced in India on…',['1 July 2017','1 April 2016','8 November 2016','1 January 2018'],'It replaced many earlier indirect taxes.','Indian economy – Taxation'],
[2,'UPI (Unified Payments Interface) was developed by…',['NPCI','RBI','SEBI','NABARD'],'The National Payments Corporation of India launched UPI in 2016.','Digital payments in India'],
[2,'The SENSEX is the stock index of…',['Bombay Stock Exchange','National Stock Exchange','Reserve Bank of India','SEBI'],'It tracks 30 large companies on the BSE.','Indian financial markets'],
[2,'Which body regulates the securities market in India?',['SEBI','RBI','NITI Aayog','IRDAI'],'The Securities and Exchange Board of India was set up in 1988.','Indian financial markets']]}];
const GKL=[['Easy','#22C55E','🟢'],['Standard','#3B82F6','🔵'],['Hard','#A855F7','🟣']];
function gkItem(t,i){const r=t.q[i];const idx=shuffle([0,1,2,3]);return {key:t.id+i,lv:r[0],q:esc(r[1]),o:idx.map(k=>esc(r[2][k])),a:idx.indexOf(0),ex:esc(r[3]),ref:r[4],topic:t.n,ic:t.ic}}
/* ordered pool for hosted games: easy → standard → hard */
function gkOrdered(ids,n){const ts=GK.filter(t=>ids.includes(t.id));const by=[[],[],[]];ts.forEach(t=>t.q.forEach((r,i)=>by[r[0]].push([t,i])));by.forEach(a=>a.splice(0,a.length,...shuffle(a)));
 const per=[Math.ceil(n/3),Math.ceil(n/3),n-2*Math.ceil(n/3)];const out=[];by.forEach((a,l)=>out.push(...a.slice(0,Math.max(0,per[l]))));
 if(out.length<n){const rest=[].concat(...by).filter(x=>!out.includes(x));out.push(...rest.slice(0,n-out.length))}
 return out.map(([t,i])=>gkItem(t,i)).sort((x,y)=>x.lv-y.lv)}
/* solo adaptive engine */
let GKS=null;
function gkToggle(id){const s=LQ.gkSel||(LQ.gkSel=[]);const i=s.indexOf(id);i<0?s.push(id):s.splice(i,1);render()}
function gkSurprise(){const t=GK[Math.floor(Math.random()*GK.length)];LQ.gkSel=[t.id];render()}
function gkStart(){const sel=(LQ.gkSel&&LQ.gkSel.length)?LQ.gkSel:GK.map(t=>t.id);const n=LQ.gkN||10;
 GKS={sel,n,i:0,lv:0,streak:0,miss:0,score:0,right:0,used:new Set(),hist:[],peak:0,cur:null,res:null,T:20};LQ.v='gkplay';gkNext()}
function gkPick(){const ts=GK.filter(t=>GKS.sel.includes(t.id));const tryLv=l=>{const c=[];ts.forEach(t=>t.q.forEach((r,i)=>{if(r[0]===l&&!GKS.used.has(t.id+i))c.push([t,i])}));return c};
 for(const l of [GKS.lv,GKS.lv+1,GKS.lv-1,GKS.lv+2,GKS.lv-2]){if(l<0||l>2)continue;const c=tryLv(l);if(c.length){const[t,i]=c[Math.floor(Math.random()*c.length)];GKS.used.add(t.id+i);return gkItem(t,i)}}return null}
function gkNext(){if(GKS.i>=GKS.n){LQ.v='gkend';const pct=Math.round(100*GKS.right/Math.max(1,GKS.hist.length));gAward(10,{quiz:1,pct,subj:['General Knowledge']});clearInterval(GKS.tick);render();scrollTo(0,0);return}
 const it=gkPick();if(!it){GKS.n=GKS.i;return gkNext()}GKS.cur=it;GKS.res=null;GKS.end=Date.now()+GKS.T*1000;GKS.lvUp=null;
 clearInterval(GKS.tick);GKS.tick=setInterval(()=>{const left=GKS.end-Date.now();const el=document.getElementById('gkT');if(el){el.textContent=Math.max(0,Math.ceil(left/1000));el.parentNode.style.setProperty('--p',Math.max(0,left/(GKS.T*1000)))}
  if(left<=3000&&left>0&&Math.ceil(left/1000)!==GKS._lb){GKS._lb=Math.ceil(left/1000);lqBeep(880,80)}if(left<=0&&!GKS.res)gkAnswer(-1)},200);render();scrollTo(0,0)}
function gkAnswer(k){if(!GKS||GKS.res)return;clearInterval(GKS.tick);const it=GKS.cur;const ok=k===it.a;const left=Math.max(0,GKS.end-Date.now());const before=GKS.lv;
 let pts=0;if(ok){pts=(it.lv+1)*100+Math.round(100*left/(GKS.T*1000));GKS.score+=pts;GKS.right++;GKS.streak++;GKS.miss=0;if(GKS.streak>=2&&GKS.lv<2){GKS.lv++;GKS.streak=0}}
 else{GKS.streak=0;GKS.miss++;if(GKS.miss>=2&&GKS.lv>0){GKS.lv--;GKS.miss=0}}
 GKS.peak=Math.max(GKS.peak,GKS.lv);GKS.lvUp=GKS.lv>before?'up':GKS.lv<before?'down':null;GKS.hist.push({topic:it.topic,ic:it.ic,lv:it.lv,ok});GKS.res={k,ok,pts};GKS.i++;
 lqChime(ok);gAward(ok?10:0,{q:1,c:ok?1:0});render()}
function gkLvBar(){return `<div class="gklv">${GKL.map(([n,c,e],i)=>`<span class="${i===GKS.lv?'on':i<GKS.lv?'past':''}" style="--c:${c}">${e} ${n}</span>`).join('<i>➜</i>')}</div>`}
function gkView(){const L=LQ;const head=`<div class="lqhead"><h2>🧠 GK Challenge</h2><div class="row" style="flex:0 0 auto;gap:8px"><button class="iconbtn" onclick="store.set('lqMute',${!store.get('lqMute',false)});render()" title="Sound">${store.get('lqMute',false)?'🔇':'🔊'}</button><button class="btn ghost sm" onclick="if(GKS)clearInterval(GKS.tick);LQ.v='home';render()">✕ Exit</button></div></div>`;
 if(L.v==='gk'){const sel=L.gkSel||[];return head+`<div class="gkhero"><h1>🧠 What are you curious about?</h1><p>Pick one or more topics. Questions start <b>easy</b> and climb to <b>standard</b> and <b>hard</b> as you get them right.</p></div>
  <div class="gktopics">${GK.map(t=>`<button class="gktopic${sel.includes(t.id)?' on':''}" style="--g1:${t.c[0]};--g2:${t.c[1]}" onclick="gkToggle('${t.id}')"><span>${t.ic}</span><b>${t.n}</b><small>${t.q.length} questions</small>${sel.includes(t.id)?'<i>✓</i>':''}</button>`).join('')}</div>
  <div class="card gkopts"><div class="row" style="flex-wrap:wrap;gap:8px;align-items:center"><b style="flex:0 0 auto">Questions:</b>${[10,15,20].map(n=>`<button class="chip${(L.gkN||10)===n?' on':''}" style="flex:0 0 auto" onclick="LQ.gkN=${n};render()">${n}</button>`).join('')}<span style="flex:1"></span>
  <button class="btn ghost sm" style="flex:0 0 auto" onclick="gkSurprise()">🎲 Surprise me</button></div>
  <p class="dim small" style="margin-top:8px">${sel.length?`Selected: ${sel.map(id=>GK.find(t=>t.id===id).n).join(', ')}`:'No topic selected — you\'ll get a mix of all topics.'}</p>
  <button class="btn p lqgo" onclick="gkStart()">🚀 Start quiz</button></div>
  <p class="dim small">These are original practice questions on well-established facts; each answer shows a reference topic for further reading. Tell your teacher if you spot a mistake.</p>`}
 if(L.v==='gkplay'&&GKS&&GKS.cur){const it=GKS.cur,r=GKS.res;const[ln,lc,le]=GKL[it.lv];
  return head+gkLvBar()+`<div class="lqstage"><div class="lqtop"><span class="lqbadge">${r?GKS.i:GKS.i+1} / ${GKS.n}</span>${r?`<span class="lqbadge" style="background:${lc};color:#fff">${le} ${ln}</span>`:`<div class="lqtimer sm"><b id="gkT">${GKS.T}</b></div>`}<span class="lqbadge">⭐ ${GKS.score}</span></div>
  <p class="gktag">${it.ic} ${esc(it.topic)} · <b style="color:${lc}">${le} ${ln}</b></p><div class="lqq">${it.q}</div>
  ${r?`${lqTiles(it,{c:it.a})}<div class="lqfb ${r.ok?'ok':'bad'} gkfb">${r.ok&&typeof llBurst==='function'?llBurst():''}<h2>${r.ok?'🎉 Correct! +'+r.pts:r.k<0?'⏰ Time\'s up':'😮 Not quite'}</h2>
   ${GKS.lvUp==='up'?`<p class="gkup">⬆️ Level up! Next questions are <b>${GKL[GKS.lv][0]}</b></p>`:GKS.lvUp==='down'?`<p class="gkup">⬇️ Let's practise at <b>${GKL[GKS.lv][0]}</b> for a bit</p>`:''}
   <p>💡 ${it.ex}</p><p class="gkref">📚 Reference: ${esc(it.ref)}</p></div><button class="btn p lqgo" onclick="gkNext()">${GKS.i>=GKS.n?'🏁 See results':'Next question ➜'}</button>`
   :lqTiles(it,{click:true}).replace(/lqAnswer\(/g,'gkAnswer(')}</div>`}
 if(L.v==='gkend'&&GKS){const n=GKS.hist.length,pct=Math.round(100*GKS.right/Math.max(1,n));const by={};GKS.hist.forEach(h=>{by[h.topic]=by[h.topic]||[h.ic,0,0];by[h.topic][2]++;if(h.ok)by[h.topic][1]++});
  const lvl=[0,1,2].map(l=>{const a=GKS.hist.filter(h=>h.lv===l);return [a.filter(h=>h.ok).length,a.length]});
  return head+`<div class="card llres gkend">${pct>=60&&typeof llBurst==='function'?llBurst(20):''}<div class="llring" style="--p:${pct}"><b>${pct}%</b></div><h2>${pct>=80?'🏆 GK Champion!':pct>=50?'🌟 Great going!':'💪 Keep exploring!'}</h2>
  <p>⭐ <b>${GKS.score}</b> points · ${GKS.right}/${n} correct · Highest level: <b style="color:${GKL[GKS.peak][1]}">${GKL[GKS.peak][2]} ${GKL[GKS.peak][0]}</b></p>
  <div class="gklvs">${lvl.map(([a,b],l)=>`<div style="--c:${GKL[l][1]}"><b>${GKL[l][2]} ${GKL[l][0]}</b><span>${a}/${b}</span></div>`).join('')}</div>
  <div class="gkby">${Object.entries(by).map(([t,[ic,a,b]])=>`<span class="gchip ${a/b>=.6?'ok':'bad'}">${ic} ${esc(t)} ${a}/${b}</span>`).join('')}</div>
  <div class="row" style="justify-content:center;margin-top:14px"><button class="btn p" style="flex:0 0 auto" onclick="gkStart()">🔁 Play again</button><button class="btn ghost" style="flex:0 0 auto" onclick="LQ.v='gk';render()">Change topics</button></div></div>`}
 LQ.v='gk';return gkView()}
const _gkLive=V.live;V.live=()=>{if(LQ.v&&LQ.v.startsWith('gk'))return gkView();return _gkLive()};
(function(){const st=document.createElement('style');st.textContent=`
.gkhero{text-align:center;border-radius:26px;padding:24px 18px;color:#fff;background:linear-gradient(125deg,#0EA5E9,#6366F1 45%,#A855F7 75%,#EC4899);box-shadow:0 16px 34px rgba(99,102,241,.3);margin-bottom:14px}.gkhero h1{color:#fff;font-size:clamp(1.4rem,4vw,2.2rem)}.gkhero p{opacity:.95;font-weight:600;margin-top:6px}
.gktopics{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px}@media(min-width:700px){.gktopics{grid-template-columns:repeat(3,1fr)}}@media(min-width:1000px){.gktopics{grid-template-columns:repeat(4,1fr)}}
.gktopic{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;min-height:118px;justify-content:center;border:0;border-radius:22px;padding:12px;cursor:pointer;background:var(--sf);color:var(--ink);box-shadow:inset 0 0 0 2px var(--line),0 6px 0 var(--line);transition:transform .15s}
.gktopic span{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;font-size:1.7rem;background:linear-gradient(135deg,var(--g1),var(--g2));box-shadow:0 6px 14px color-mix(in srgb,var(--g2) 35%,transparent)}.gktopic b{font-size:.98rem;text-align:center}.gktopic small{color:var(--dim)}
.gktopic:hover{transform:translateY(-3px)}.gktopic.on{background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff;box-shadow:0 6px 0 color-mix(in srgb,var(--g2) 70%,#000)}.gktopic.on small{color:rgba(255,255,255,.9)}.gktopic.on span{background:rgba(255,255,255,.25);box-shadow:none}
.gktopic i{position:absolute;top:8px;inset-inline-end:10px;width:24px;height:24px;border-radius:50%;background:#fff;color:var(--g2);font-style:normal;font-weight:900;display:grid;place-items:center}
.gklv{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:12px}.gklv i{font-style:normal;color:var(--dim)}.gklv span{padding:6px 12px;border-radius:999px;font-weight:800;font-size:.85rem;background:var(--line);color:var(--dim);transition:.3s}
.gklv span.past{background:color-mix(in srgb,var(--c) 25%,var(--sf));color:var(--ink)}.gklv span.on{background:var(--c);color:#fff;box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 25%,transparent);transform:scale(1.08)}
.gktag{text-align:center;color:var(--dim);font-weight:700}.gkfb{text-align:start;padding:20px}.gkfb h2{text-align:center}.gkup{text-align:center;font-weight:800;background:rgba(255,255,255,.2);border-radius:14px;padding:6px;margin:8px 0}.gkref{opacity:.9;font-size:.9rem;margin-top:6px}
.gklvs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}.gklvs div{border-radius:16px;padding:10px;background:color-mix(in srgb,var(--c) 12%,var(--sf));border:2px solid color-mix(in srgb,var(--c) 35%,transparent);display:flex;flex-direction:column}.gklvs span{font:800 1.3rem var(--d);color:var(--c)}
.gkby{display:flex;flex-wrap:wrap;justify-content:center;gap:4px}`;document.head.appendChild(st)})();

/* ===== GK bank, part 2: 100 more original questions (correct option first; shuffled at play time) ===== */
const GK2={
his:[
[0,'Who is known as the "Iron Man of India"?',['Sardar Vallabhbhai Patel','Bhagat Singh','Subhas Chandra Bose','Lala Lajpat Rai'],'Patel united over 560 princely states with India after independence.','Modern Indian history'],
[0,'Who gave the slogan "Jai Jawan Jai Kisan"?',['Lal Bahadur Shastri','Jawaharlal Nehru','Indira Gandhi','Mahatma Gandhi'],'Shastri raised it in 1965 to honour soldiers and farmers.','Modern Indian history'],
[0,'The Quit India Movement was launched in…',['1942','1930','1920','1947'],'Gandhiji gave the call "Do or Die" in August 1942.','Indian national movement'],
[1,'Emperor Ashoka turned to Buddhism after which war?',['Kalinga War','Battle of Panipat','Battle of Plassey','Battle of Haldighati'],'The bloodshed of the Kalinga War (c. 261 BCE) changed Ashoka.','Ancient Indian history – Mauryas'],
[1,'The First Battle of Panipat (1526) laid the foundation of which empire?',['Mughal Empire','Maratha Empire','Maurya Empire','Gupta Empire'],'Babur defeated Ibrahim Lodi.','Medieval Indian history'],
[1,'Who founded the Arya Samaj in 1875?',['Swami Dayananda Saraswati','Swami Vivekananda','Raja Ram Mohan Roy','Jyotiba Phule'],'Its motto was "Back to the Vedas".','Social reform movements'],
[2,'Who was the first Governor-General of independent India?',['Lord Mountbatten','C. Rajagopalachari','Lord Wavell','Lord Linlithgow'],'C. Rajagopalachari was the first (and only) Indian Governor-General.','Modern Indian history'],
[2,'The Partition of Bengal (1905) was ordered by…',['Lord Curzon','Lord Minto','Lord Ripon','Lord Lytton'],'It sparked the Swadeshi Movement; it was annulled in 1911.','Indian national movement'],
[2,'The Simon Commission was boycotted mainly because it had no…',['Indian member','British member','Muslim member','Woman member'],'Indians protested with the slogan "Simon, Go Back" in 1928.','Indian national movement']],
geo:[
[0,'Which is the smallest continent?',['Australia','Europe','Antarctica','South America'],'Australia is both a country and a continent.','World geography'],
[0,'The Thar Desert lies mainly in which state?',['Rajasthan','Gujarat','Punjab','Haryana'],'It is also called the Great Indian Desert.','Geography of India'],
[0,'Mount Everest is in which mountain range?',['Himalayas','Andes','Alps','Western Ghats'],'At about 8,849 m, it is the world\'s highest peak.','World geography'],
[1,'Which is the largest Indian state by area?',['Rajasthan','Madhya Pradesh','Maharashtra','Uttar Pradesh'],'Rajasthan covers about 10% of India\'s area.','Geography of India'],
[1,'Which river is called the "Dakshin Ganga"?',['Godavari','Krishna','Kaveri','Mahanadi'],'The Godavari is the longest river of peninsular India.','Geography of India – rivers'],
[1,'The Western Ghats are also known as…',['Sahyadri','Aravalli','Satpura','Vindhya'],'They run parallel to India\'s west coast.','Physical geography of India'],
[2,'What is the southernmost point of India?',['Indira Point','Kanyakumari','Rameswaram','Port Blair'],'Indira Point is on Great Nicobar Island; Kanyakumari is the mainland\'s tip.','Geography of India'],
[2,'Which river flows west through a rift valley between the Vindhya and Satpura ranges?',['Narmada','Godavari','Krishna','Mahanadi'],'The Narmada flows into the Arabian Sea through the Gulf of Khambhat.','Geography of India – rivers'],
[2,'The Equator passes through which of these countries?',['Kenya','India','Egypt','Mexico'],'It also crosses Brazil, Indonesia and Ecuador, among others.','World geography']],
pol:[
[0,'Who heads the government of an Indian state?',['The Chief Minister','The Governor','The President','The Prime Minister'],'The Governor is the constitutional head; the CM leads the government.','Indian polity – State government'],
[0,'Republic Day is celebrated every year on…',['26 January','15 August','2 October','26 November'],'26 November is Constitution Day.','Constitution of India'],
[0,'The Preamble calls India a sovereign, socialist, secular, democratic…',['Republic','Kingdom','Federation','Union Territory'],'"Republic" means the head of state is elected, not hereditary.','Preamble to the Constitution'],
[1,'Fundamental Rights are listed in which Part of the Constitution?',['Part III','Part IV','Part I','Part V'],'Part IV has the Directive Principles.','Constitution of India, Part III'],
[1,'Who is the ex-officio Chairman of the Rajya Sabha?',['The Vice-President','The President','The Speaker','The Prime Minister'],'The Speaker presides over the Lok Sabha.','Constitution of India, Article 64'],
[1,'The motto "Satyameva Jayate" is taken from the…',['Mundaka Upanishad','Rigveda','Bhagavad Gita','Arthashastra'],'It means "Truth alone triumphs".','National emblem of India'],
[2,'Which amendment added "socialist" and "secular" to the Preamble?',['42nd Amendment (1976)','44th Amendment (1978)','73rd Amendment (1992)','1st Amendment (1951)'],'It also added "integrity" to "unity of the Nation".','Constitution of India – Amendments'],
[2,'Which amendment gave constitutional status to Panchayati Raj?',['73rd Amendment','74th Amendment','61st Amendment','52nd Amendment'],'The 74th did the same for urban local bodies.','Constitution of India – Amendments']],
sci:[
[0,'How many bones are there in an adult human body?',['206','300','186','212'],'Babies are born with about 300 bones; some fuse as they grow.','Biology – Skeletal system'],
[0,'Water is made of hydrogen and…',['Oxygen','Nitrogen','Carbon','Helium'],'Its formula is H₂O.','NCERT Science – Matter'],
[0,'Which part of a plant mainly makes food?',['Leaf','Root','Stem','Flower'],'Leaves contain chlorophyll for photosynthesis.','NCERT Science – Nutrition in plants'],
[1,'What is the chemical formula of common salt?',['NaCl','KCl','NaOH','CaCO₃'],'Sodium chloride.','NCERT Science – Acids, bases and salts'],
[1,'Lack of which vitamin causes scurvy?',['Vitamin C','Vitamin A','Vitamin B1','Vitamin D'],'Citrus fruits like lemon and amla are rich in vitamin C.','NCERT Science – Components of food'],
[1,'Which part of the cell is called its "powerhouse"?',['Mitochondria','Nucleus','Ribosome','Cell wall'],'Mitochondria release energy from food.','NCERT Science – The cell'],
[2,'What is the SI unit of force?',['Newton','Joule','Watt','Pascal'],'1 N = 1 kg·m/s².','NCERT Science – Force and laws of motion'],
[2,'Sound travels fastest through…',['Steel','Water','Air','Vacuum'],'Sound needs a medium; it is fastest in solids and cannot travel in a vacuum.','NCERT Science – Sound'],
[2,'Ohm\'s law states that (at constant temperature)…',['V = IR','P = VI','F = ma','E = mc²'],'Voltage across a conductor is proportional to the current through it.','NCERT Science – Electricity']],
spc:[
[0,'Which planet is closest to the Sun?',['Mercury','Venus','Earth','Mars'],'Mercury takes only 88 days to orbit the Sun.','Solar System'],
[0,'Who was the first person to walk on the Moon?',['Neil Armstrong','Yuri Gagarin','Buzz Aldrin','Rakesh Sharma'],'Apollo 11, July 1969.','History of space exploration'],
[0,'How many planets are there in our Solar System?',['8','9','7','10'],'Pluto was reclassified as a dwarf planet in 2006.','Solar System'],
[1,'Who was the first Indian to travel to space?',['Rakesh Sharma','Kalpana Chawla','Sunita Williams','Vikram Sarabhai'],'He flew aboard a Soviet Soyuz spacecraft in 1984.','History of space exploration'],
[1,'About how long does Earth take to go around the Sun once?',['365¼ days','24 hours','30 days','100 days'],'The extra ¼ day is why we have a leap year every 4 years.','NCERT Geography – Earth\'s motions'],
[1,'What is the name of India\'s human spaceflight programme?',['Gaganyaan','Chandrayaan','Mangalyaan','Aditya'],'It aims to send Indian astronauts to space on an Indian rocket.','ISRO – Gaganyaan'],
[2,'Which is the largest moon in the Solar System?',['Ganymede','Titan','Earth\'s Moon','Europa'],'Ganymede orbits Jupiter and is bigger than Mercury.','Solar System'],
[2,'Which planet spins on its side, tilted about 98°?',['Uranus','Neptune','Saturn','Mars'],'Its extreme tilt gives very long seasons.','Solar System'],
[2,'ISRO\'s headquarters is in which city?',['Bengaluru','Sriharikota','Thiruvananthapuram','Ahmedabad'],'Launches happen from Sriharikota in Andhra Pradesh.','ISRO']],
spt:[
[0,'How many players from each team are on the court in kabaddi?',['7','6','11','5'],'Each team fields seven players at a time.','Kabaddi rules'],
[0,'Wimbledon is a famous championship of which sport?',['Tennis','Golf','Cricket','Badminton'],'It is played on grass courts in London.','Sports basics'],
[0,'The Arjuna Award is given for excellence in…',['Sports','Literature','Science','Films'],'It is presented by the Government of India.','National sports awards'],
[1,'How long is a cricket pitch?',['22 yards','20 yards','25 yards','18 yards'],'About 20.12 metres between the stumps.','Laws of cricket'],
[1,'Which city hosted the 2010 Commonwealth Games?',['New Delhi','Mumbai','Glasgow','Melbourne'],'It was the first time India hosted the Commonwealth Games.','Commonwealth Games history'],
[1,'How many players from each team are on the court in volleyball?',['6','5','7','9'],'Players rotate positions after winning back the serve.','Volleyball rules'],
[2,'Who was the first Indian woman to win an Olympic medal?',['Karnam Malleswari','P. V. Sindhu','Saina Nehwal','Mary Kom'],'Bronze in weightlifting at Sydney 2000.','Olympic history'],
[2,'The Thomas Cup is associated with which sport?',['Badminton','Tennis','Hockey','Table tennis'],'It is the world men\'s team badminton championship.','Badminton history']],
art:[
[0,'Onam is mainly celebrated in…',['Kerala','Gujarat','Punjab','Bihar'],'It is a harvest festival with snake-boat races and floral pookalam.','Indian festivals'],
[0,'Bihu is a festival of which state?',['Assam','Odisha','Goa','Haryana'],'Bohag (Rongali) Bihu marks the Assamese New Year.','Indian festivals'],
[0,'The Rann Utsav is held in which part of Gujarat?',['Kutch','Saurashtra','Surat','Ahmedabad'],'It is celebrated on the white salt desert of the Rann of Kutch.','Gujarat tourism and culture'],
[1,'Kuchipudi is a classical dance from…',['Andhra Pradesh','Tamil Nadu','Kerala','Odisha'],'It is named after a village in Andhra Pradesh.','Classical dances of India'],
[1,'Ustad Bismillah Khan made which instrument famous?',['Shehnai','Sitar','Tabla','Sarod'],'He was awarded the Bharat Ratna in 2001.','Indian classical music'],
[1,'The ruins of Hampi are in which state?',['Karnataka','Telangana','Maharashtra','Tamil Nadu'],'Hampi was the capital of the Vijayanagara Empire.','Indian art and architecture'],
[2,'Who wrote the poem "Saare Jahan Se Achha"?',['Muhammad Iqbal','Rabindranath Tagore','Bankim Chandra Chattopadhyay','Subramania Bharati'],'Written in Urdu in 1904.','Indian literature'],
[2,'The Khajuraho group of temples is in which state?',['Madhya Pradesh','Rajasthan','Uttar Pradesh','Odisha'],'Built by the Chandela dynasty; a UNESCO World Heritage Site.','Indian art and architecture']],
env:[
[0,'Which of these is biodegradable?',['Banana peel','Plastic bottle','Glass jar','Aluminium can'],'Microbes can break it down naturally.','NCERT Science – Waste management'],
[0,'Which gas do green plants release during photosynthesis?',['Oxygen','Carbon dioxide','Methane','Smoke'],'That oxygen is what we breathe.','NCERT Science – Nutrition in plants'],
[1,'Earth Day is observed every year on…',['22 April','5 June','21 March','16 September'],'First observed in 1970.','Environmental awareness days'],
[1,'Jim Corbett National Park is in which state?',['Uttarakhand','Madhya Pradesh','Assam','Karnataka'],'India\'s oldest national park, set up in 1936.','Wildlife of India'],
[1,'Which is the largest mangrove forest in the world?',['Sundarbans','Bhitarkanika','Pichavaram','Everglades'],'Shared by India and Bangladesh; home to the Royal Bengal tiger.','Wildlife of India'],
[2,'Acid rain is mainly caused by which gases?',['Sulphur dioxide and nitrogen oxides','Oxygen and nitrogen','Helium and neon','Water vapour and argon'],'They dissolve in rainwater to form acids.','Environmental science – Air pollution'],
[2,'Project Tiger was launched in…',['1973','1985','1952','1992'],'It began on 1 April 1973 from Jim Corbett National Park.','Project Tiger / NTCA'],
[2,'The Montreal Protocol is an agreement to…',['Protect the ozone layer','Save tigers','Clean rivers','Stop deforestation'],'It phases out ozone-depleting chemicals like CFCs.','International environmental agreements']],
cmp:[
[0,'Which device shows the computer\'s output on a screen?',['Monitor','Keyboard','Mouse','Scanner'],'A printer gives output on paper.','Computer basics'],
[0,'Which of these is a search engine?',['Google','Microsoft Word','Paint','Calculator'],'Search engines help find information on the web.','Internet basics'],
[0,'CPU stands for…',['Central Processing Unit','Computer Power Unit','Central Program Utility','Control Processing User'],'It executes program instructions.','Computer basics'],
[1,'URL stands for…',['Uniform Resource Locator','Universal Read Link','Unique Remote Line','User Resource Link'],'A URL is a web address.','Internet basics'],
[1,'Which is the largest unit of storage?',['Terabyte (TB)','Gigabyte (GB)','Megabyte (MB)','Kilobyte (KB)'],'KB < MB < GB < TB.','Computer basics – Memory units'],
[1,'In email, "cc" means…',['Carbon copy','Closed copy','Computer code','Current contact'],'Everyone can see who was cc\'d; "bcc" hides recipients.','Internet basics – Email'],
[2,'Which language is used to style (design) web pages?',['CSS','SQL','C++','Java'],'HTML gives structure; CSS gives colours, fonts and layout.','Web technology'],
[2,'"Phishing" means…',['Fake messages that try to steal passwords or money','A fast internet connection','A type of computer virus scan','Backing up your files'],'Never share OTPs or passwords, even if a message looks official.','Cyber safety']],
inv:[
[0,'Which scientist is famous for the equation E = mc²?',['Albert Einstein','Isaac Newton','Galileo Galilei','Nikola Tesla'],'It shows mass and energy are equivalent.','History of physics'],
[0,'Who is widely credited with inventing radio communication?',['Guglielmo Marconi','Thomas Edison','Graham Bell','James Watt'],'He sent radio signals across the Atlantic in 1901.','History of technology'],
[0,'Who demonstrated the first working television system in 1926?',['John Logie Baird','Thomas Edison','Marconi','Wright brothers'],'His system was mechanical; electronic TV came later.','History of technology'],
[1,'Who developed the movable-type printing press in Europe?',['Johannes Gutenberg','Leonardo da Vinci','Isaac Newton','James Watt'],'Around 1440, it made books much cheaper.','History of technology'],
[1,'Who was the first woman to win a Nobel Prize?',['Marie Curie','Mother Teresa','Rosalind Franklin','Florence Nightingale'],'Physics 1903; she also won Chemistry in 1911.','History of science'],
[1,'Who is known as the father of the Indian space programme?',['Vikram Sarabhai','A. P. J. Abdul Kalam','Homi J. Bhabha','Satish Dhawan'],'He founded INCOSPAR, which became ISRO.','History of science in India'],
[2,'Who described the double-helix structure of DNA in 1953?',['Watson and Crick','Darwin and Wallace','Mendel and Morgan','Pasteur and Koch'],'Rosalind Franklin\'s X-ray images were key to the discovery.','History of biology'],
[2,'Homi J. Bhabha is known as the father of India\'s…',['Nuclear programme','Space programme','Green Revolution','Missile programme'],'He founded TIFR and the atomic energy establishment at Trombay.','History of science in India']],
ani:[
[0,'Which animal is called the "king of the jungle"?',['Lion','Tiger','Elephant','Bear'],'A traditional name, even though lions mostly live in grasslands.','Zoology basics'],
[0,'How many legs does an insect have?',['6','8','4','10'],'Insects have three body parts and six legs.','Zoology – Insects'],
[0,'Which bird can copy human speech?',['Parrot','Crow','Pigeon','Owl'],'Mynas can mimic sounds too.','Zoology – Birds'],
[1,'Which is the largest bird in the world?',['Ostrich','Eagle','Emu','Albatross'],'It can be over 2.5 m tall.','Zoology – Birds'],
[1,'Animals that are active at night are called…',['Nocturnal','Diurnal','Aquatic','Arboreal'],'Owls and bats are nocturnal.','Zoology basics'],
[1,'What is India\'s national aquatic animal?',['Ganges river dolphin','Blue whale','Sea turtle','Crocodile'],'Declared after a 2009 decision to help protect it.','National symbols of India'],
[2,'A group of lions is called a…',['Pride','Herd','Pack','School'],'A group of wolves is a pack; of fish, a school.','Zoology basics'],
[2,'Which of these mammals lays eggs?',['Platypus','Dolphin','Bat','Kangaroo'],'Platypuses and echidnas are egg-laying mammals (monotremes).','Zoology – Mammals']],
eco:[
[0,'A place where people buy and sell goods is called a…',['Market','Library','Museum','Hospital'],'Markets can be local shops, weekly haats or online.','Economics basics'],
[0,'Scanning a QR code with a phone to pay usually uses…',['UPI','A cheque','A postcard','A ration card'],'UPI moves money instantly between bank accounts.','Digital payments in India'],
[0,'Saving money means…',['Spending less than you earn','Spending all you earn','Borrowing from friends','Losing money'],'Savings help in emergencies and for future goals.','Financial literacy'],
[1,'Whose signature appears on Indian currency notes (except ₹1)?',['RBI Governor','Prime Minister','Finance Minister','President'],'The ₹1 note is signed by the Finance Secretary.','Indian currency'],
[1,'Who presents the Union Budget in Parliament?',['The Finance Minister','The President','The RBI Governor','The Speaker'],'It is usually presented on 1 February.','Indian economy – Budget'],
[1,'GDP stands for…',['Gross Domestic Product','General Development Plan','Gross Daily Price','Government Debt Payment'],'It measures the value of goods and services produced in a country.','Economics basics'],
[2,'NITI Aayog replaced which body in 2015?',['Planning Commission','Finance Commission','Election Commission','RBI Board'],'NITI stands for National Institution for Transforming India.','Indian economy – Institutions'],
[2,'Income tax is an example of a…',['Direct tax','Indirect tax','Customs duty','Sales tax'],'You pay it directly to the government; GST is indirect.','Indian economy – Taxation']]};
GK.forEach(t=>{if(GK2[t.id])t.q.push(...GK2[t.id])});



/* ===== Google Sheet question bank =====
   The site reads the "Questions" tab of Saurabh's sheet (view-only link) through Google's
   gviz endpoint, loaded as a script with a callback (no CORS needed). Rows with
   "Show on site" = Yes become practice questions. Cached in the browser for offline use. */
const GSQ_ID='1FhcnmG3F6WB3OhJqGHIQv24elH2Qn0n4TT4HS39DwQo';
const GSQ_URL='https://docs.google.com/spreadsheets/d/'+GSQ_ID+'/edit';
let GSQ=store.get('gsq',[]);let GSQ_INFO=store.get('gsqInfo',{n:GSQ.length,at:0,skipped:0,state:'cached'});
const _gsqQs=db.qs;let _gsqB=null,_gsqR=null,_gsqN=-1;db.qs=()=>{const b0=_gsqQs();if(b0===_gsqB&&GSQ.length===_gsqN)return _gsqR;const base=b0.filter(q=>!String(q.id).startsWith('gs_'));_gsqB=b0;_gsqN=GSQ.length;return _gsqR=GSQ.length?base.concat(GSQ):base};
if(db.saveQs){const _sv=db.saveQs;db.saveQs=v=>_sv((v||[]).filter(q=>!String(q.id).startsWith('gs_')))}
function gsqFmt(s){return esc(String(s||'').trim()).replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/\^([A-Za-z0-9+\-]+)/g,'<sup>$1</sup>').replace(/_\{([^}]*)\}/g,'<sub>$1</sub>').replace(/(?<=[A-Za-z0-9)])_([0-9]+)/g,'<sub>$1</sub>').replace(/\n/g,'<br>')}
function gsqParse(resp){const t=resp&&resp.table;if(!t)throw new Error('no table');const cols=t.cols.map(c=>String(c.label||'').trim().toLowerCase());
 const ix=n=>cols.findIndex(c=>c.startsWith(n));const C={show:ix('show'),cls:ix('class'),subj:ix('subject'),chap:ix('chapter'),diff:ix('difficulty'),q:ix('question'),a:ix('option a'),b:ix('option b'),c:ix('option c'),d:ix('option d'),ans:ix('correct'),ex:ix('explanation'),rev:ix('reviewed'),src:ix('source')};
 const val=(r,k)=>{const i=C[k];if(i<0||!r.c||!r.c[i])return '';const c=r.c[i];return String(c.f!=null?c.f:c.v!=null?c.v:'').trim()};
 const out=[],gk=[];let skipped=0;
 (t.rows||[]).forEach(r=>{if(val(r,'show').toLowerCase()!=='yes')return;const raw={cls:val(r,'cls'),subj:val(r,'subj'),chap:val(r,'chap')||'General',q:val(r,'q'),o:['a','b','c','d'].map(k=>val(r,k)),ans:val(r,'ans').toUpperCase().slice(0,1)};
  const a='ABCD'.indexOf(raw.ans);if(!raw.cls||!raw.subj||!raw.q||raw.o.some(x=>!x)||a<0){skipped++;return}
  const d=val(r,'diff').toLowerCase();const diff=d.startsWith('h')||d.startsWith('adv')?'adv':d.startsWith('s')?'std':'easy';const rev=val(r,'rev').toLowerCase()==='yes';
  const id='gs_'+gHash(raw.cls+'|'+raw.q).toString(36);
  out.push({id,cls:raw.cls,subj:raw.subj,chap:raw.chap,diff,lang:'en',q:gsqFmt(raw.q),o:raw.o.map(gsqFmt),a,ex:gsqFmt(val(r,'ex'))||'—',status:rev?'Teacher reviewed':'Draft – needs teacher review',src:val(r,'src')||'Saurabh Eduverse question bank'});
  if(/^general knowledge$/i.test(raw.cls))gk.push([raw.subj,[diff==='adv'?2:diff==='std'?1:0,raw.q,[raw.o[a],...raw.o.filter((_,i)=>i!==a)],val(r,'ex')||'',val(r,'src')||'Saurabh Eduverse question bank']])});
 return {out,gk,skipped}}
function gsqApplyGK(gk){if(typeof GK==='undefined')return;GK.forEach(t=>{t.q=t.q.filter(x=>!x._gs)});gk.forEach(([topic,row])=>{const t=GK.find(x=>x.n.toLowerCase()===topic.toLowerCase());if(t){row._gs=1;t.q.push(row)}})}
function gsqLoad(manual){if(GSQ_INFO.state==='loading')return;GSQ_INFO.state='loading';
 const cb='gsqCb'+Date.now();const s=document.createElement('script');let done=false;
 const finish=(ok,msg)=>{if(done)return;done=true;delete window[cb];s.remove();if(!ok){GSQ_INFO.state='error';GSQ_INFO.err=msg;store.set('gsqInfo',GSQ_INFO);if(manual)alert('Could not read the Google Sheet: '+msg);if(view==='admin')render()}};
 window[cb]=resp=>{try{if(resp.status==='error')throw new Error((resp.errors&&resp.errors[0]&&resp.errors[0].detailed_message)||'sheet error');
   const {out,gk,skipped}=gsqParse(resp);GSQ=out;store.set('gsq',out);store.set('gsqGK',gk);gsqApplyGK(gk);GSQ_INFO={n:out.length,skipped,at:Date.now(),state:'ok'};store.set('gsqInfo',GSQ_INFO);
   finish(true);if(manual)alert('Synced '+out.length+' question'+(out.length===1?'':'s')+' from the Google Sheet'+(skipped?' ('+skipped+' incomplete rows skipped)':'')+'.');
   if(view!=='quiz'&&!(view==='live'&&LQ.v!=='home'))render()}catch(e){finish(false,e.message)}};
 s.onerror=()=>finish(false,'network error');setTimeout(()=>finish(false,'timed out'),15000);
 s.src='https://docs.google.com/spreadsheets/d/'+GSQ_ID+'/gviz/tq?headers=1&sheet=Questions&tqx=responseHandler:'+cb;document.head.appendChild(s)}
gsqApplyGK(store.get('gsqGK',[]));
addEventListener('load',()=>setTimeout(()=>gsqLoad(false),1500),{once:true});
if(typeof A!=='undefined'&&A.integrations){const _gsA=A.integrations;A.integrations=()=>`<div class="card" style="margin-bottom:14px;border-top:5px solid #16A34A"><h3>📗 Google Sheet question bank</h3>
<p>Status: <b>${GSQ_INFO.state==='ok'?'✅ Connected':GSQ_INFO.state==='loading'?'⏳ Syncing…':GSQ_INFO.state==='error'?'⚠️ Could not sync ('+esc(GSQ_INFO.err||'')+')':'💾 Using saved copy'}</b> · <b>${GSQ.length}</b> questions live${GSQ_INFO.skipped?` · ${GSQ_INFO.skipped} incomplete rows skipped`:''}${GSQ_INFO.at?` · last sync ${new Date(GSQ_INFO.at).toLocaleString('en-IN')}`:''}</p>
<p class="dim small">Add a row in the sheet, set <b>Show on site</b> to Yes, and every student gets it the next time they open or refresh the website. Rows with Class or exam = "General Knowledge" and Subject = a GK topic name (for example "Sports") are also added to the GK Challenge.</p>
<div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn p sm" style="flex:0 0 auto" href="${GSQ_URL}" target="_blank" rel="noopener">📝 Open the sheet ↗</a><button class="btn ghost sm" style="flex:0 0 auto" onclick="gsqLoad(true)">🔄 Sync now</button></div></div>`+_gsA()}

/* ============ SANDBOX-SAFE DIALOGS ============ */
window.alert=m=>{let d=document.getElementById('toast');if(!d){d=document.createElement('div');d.id='toast';d.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 18px;border-radius:12px;z-index:99;max-width:90%';document.body.appendChild(d)}d.textContent=m;d.style.display='block';clearTimeout(d._t);d._t=setTimeout(()=>d.style.display='none',3000)};
let _pend=null;window.confirm=m=>{if(_pend===m){_pend=null;return true}_pend=m;alert(m+' Tap again to confirm.');setTimeout(()=>{if(_pend===m)_pend=null},4000);return false};
function dl(name,data){app.insertAdjacentHTML('afterbegin',`<div class="card" id="expBox"><b>Export (${name})</b><p>Copy this text and save it as a .json file.</p><textarea rows="6">${esc(data)}</textarea><br><button class="btn sm" onclick="navigator.clipboard.writeText(this.previousElementSibling.previousElementSibling.value).then(()=>alert('Copied')).catch(()=>alert('Select the text and copy it manually'))">Copy</button> <button class="btn ghost sm" onclick="expBox.remove()">Close</button></div>`);scrollTo(0,0)}

/* ============ INIT ============ */
function mergeSeeds(){const q=S.get('qs',null);if(q){const ids=new Set(q.map(x=>x.id));const add=[...SEED2,...SEED3,...SEED4,...SEED5,...SEED6,...SEED7,...SEED8,...SEED9,...SEED10,...SEED11,...SEED12,...SEED13,...SEED14,...SEED15,...SEED16,...SEED17,...SEED18,...(typeof SEED19!=='undefined'?SEED19:[]),...(typeof SEED20!=='undefined'?SEED20:[]),...(typeof SEED21!=='undefined'?SEED21:[]),...(typeof SEED22!=='undefined'?SEED22:[]),...(typeof SEED23!=='undefined'?SEED23:[]),...(typeof SEED24!=='undefined'?SEED24:[]),...(typeof SEED25!=='undefined'?SEED25:[]),...(typeof SEED26!=='undefined'?SEED26:[]),...(typeof SEED27!=='undefined'?SEED27:[]),...(typeof SEED28!=='undefined'?SEED28:[]),...(typeof SEED30!=='undefined'?SEED30:[]),...(typeof SEED31!=='undefined'?SEED31:[]),...(typeof SEED32!=='undefined'?SEED32:[]),...(typeof SEED32B!=='undefined'?SEED32B:[]),...(typeof SEED33!=='undefined'?SEED33:[]),...(typeof SEED34!=='undefined'?SEED34:[]),...(typeof SEED35!=='undefined'?SEED35:[]),...(typeof SEED29!=='undefined'?SEED29:[]),...(typeof SEED_KV9!=='undefined'?SEED_KV9:[]),...(typeof SEED_CAF!=='undefined'?SEED_CAF:[]),...(typeof SEED_GM9!=='undefined'?SEED_GM9:[]),...(typeof SEED_SS9!=='undefined'?SEED_SS9:[]),...(typeof SEED_SCI10!=='undefined'?SEED_SCI10:[]),...(typeof SEED_HOT10!=='undefined'?SEED_HOT10:[])].filter(x=>!ids.has(x.id)&&!store.get('seeded_'+x.id.split('_')[0],false)).map(x=>/^Class \d+$/.test(x.cls||'')&&!PENDING.test(x.id||'')&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x);if(add.length)store.set('qs',[...q,...add])}store.set('seeded_s10',true);store.set('seeded_x3',true);store.set('seeded_p5',true);store.set('seeded_m8',true);store.set('seeded_h6',true);store.set('seeded_k12',true);store.set('seeded_e9',true);store.set('seeded_cq',true);store.set('seeded_sk',true);store.set('seeded_iq',true);store.set('seeded_cx',true);store.set('seeded_c68',true);store.set('seeded_u14',true);store.set('seeded_v15',true);store.set('seeded_w16',true);store.set('seeded_z17',true);store.set('seeded_b18',true);store.set('seeded_s19',true);store.set('seeded_s20',true);store.set('seeded_s21',true);store.set('seeded_s22',true);store.set('seeded_s23',true);store.set('seeded_s24',true);store.set('seeded_s25',true);store.set('seeded_s26',true);store.set('seeded_s27',true)}mergeSeeds();
if(!store.get('rev_s19',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s19_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s19',true)}

/* 1 Dec 2026: teacher reviewed every built-in question (school + exams) */
if(!store.get('rev_all_1dec',false)){const q=S.get('qs',null);if(q){store.set('qs',revCls(q))}store.set('rev_all_1dec',true)}
if(!store.get('rev_kb_1dec',false)){const q=S.get('qs',null);if(q){store.set('qs',revCls(q))}store.set('rev_kb_1dec',true)}
if(!store.get('rev_s20',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s20_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s20',true)}if(!store.get('rev_s21',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s21_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s21',true)}if(!store.get('rev_s22',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s22_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s22',true)}if(!store.get('rev_s23',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s23_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s23',true)}if(!store.get('rev_allcls',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^Class \d+$/.test(x.cls||'')&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_allcls',true)}if(!store.get('rev_s25',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s25_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s25',true)}if(!store.get('rm_offsyl10',false)){const q=S.get('qs',null);const R=["s25_10_eng107", "s25_10_eng108", "s25_10_eng109", "s25_10_eng34", "s25_10_eng35", "s25_10_eng36", "s25_10_eng37", "s25_10_eng93"];if(q){store.set('qs',q.filter(x=>!R.includes(x.id)))}store.set('rm_offsyl10',true)}if(!store.get('rev_s26',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^s26_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_s26',true)}
if(!store.get('rev_comp1',false)){const q=S.get('qs',null);if(q){store.set('qs',q.map(x=>/^(cq|cx)_/.test(x.id)&&/^Draft/.test(x.status||'')?{...x,status:'Teacher reviewed'}:x))}store.set('rev_comp1',true)}
if(!store.get('lib9',false)){store.set('lib',DRIVE);store.set('lib9',true)}
applyTheme();render();setFav(db.brand().logo||LOGO_FAV);


