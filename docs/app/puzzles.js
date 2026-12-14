// Puzzles from the Lichess puzzle database (https://database.lichess.org, CC0 public domain).
// Format per line: id|FEN|moves (the first one is played by the opponent)|rating|themes
// The daily puzzle is picked by date, so everyone gets the same one. Keep the order: changing it changes the calendar.
window.KBPuzzles = {
  daily: `3xuLx|8/pp2rk1p/4pbpB/2P5/Q3P3/5RP1/P3qPKP/8 w - - 9 29|a4d4 e2f3 g2f3 f6d4|1183|endgame
0s7X3|8/3P1p2/8/7R/7n/4P1k1/7p/5K2 w - - 0 64|d7d8q h2h1q f1e2 h1f3 e2d2 f3h5|1171|advancedPawn,endgame,exposedKing,fork,promotion
6yvz2|3r2k1/p3qpp1/1p1rp2p/3b4/1P4N1/2nQPP2/P1B3PP/2RR2K1 b - - 2 23|c3d1 d3h7 g8f8 h7h8|1156|kingsideAttack,mate,mateIn2
95p7J|8/6b1/6N1/1k5P/p7/K7/8/8 w - - 1 58|g6e7 g7f8 a3b2 f8e7|1105|endgame,pin
5gbeQ|5k2/1b3p1r/pp1p2R1/3p1qPp/1P1p4/P2P4/2PQP1BK/8 w - - 0 32|g6d6 f5e5 h2h1 e5d6|1001|endgame,fork
0SFX7|8/R7/3P1kp1/3B3p/2p1P3/4rPR1/8/1n1r1K2 w - - 11 50|f1g2 e3e2 g2h3 d1h1|1168|endgame,mate,mateIn2
0QgIF|4r3/p1p1qp1k/1p1r2p1/2p3Rp/4P2P/2Q2PR1/P1P2P1K/8 b - - 1 27|a7a5 g5h5 g6h5 c3g7|1287|endgame,mate,mateIn2,sacrifice
4nrEX|6rk/pp3n2/4Q2p/3q3P/3P1p2/2P5/PP3P2/4RR1K w - - 7 36|e1e4 d5h5 e6h3 h5h3|1170|endgame,mate,mateIn2
01NfS|r3k2r/pp2bppp/2pQ4/2Bn4/6P1/3P4/PPP4P/1K2R1Nq b kq - 3 19|a8d8 e1e7 d5e7 d6e7|1160|mate,mateIn2
6684f|r2qkb1r/pp2pppp/2n4n/1B1pP3/3p4/2P3N1/PP3PPP/1RBQK2R w Kkq - 0 9|c3d4 d8a5 b2b4 a5b5|1094|fork
6XQDz|2kr1b1Q/1p1b4/p1p1p1p1/P2pPq2/5P2/2N5/1PP3PP/R4RK1 w - - 0 18|c3a4 f8c5 a4c5 d8h8|1070|discoveredAttack
2D5wj|3k4/5B2/1p6/1P2Q2p/3pPnpP/1R4B1/5PPK/2q1r3 w - - 1 45|g3f4 e1h1 h2g3 h1h3 g2h3 c1g1|1176|endgame,mate,mateIn3,sacrifice
0Qm4h|8/1p2bpQ1/3p3p/2p1p2k/4P3/3Pq1PK/P7/8 b - - 0 34|e3g5 g3g4 g5g4 g7g4|1239|endgame,mate,mateIn2,xRayAttack
96CA7|6k1/2r2p1p/1N4p1/2p3br/P7/PQ1P2P1/1B1R1P1q/4RK2 w - - 2 31|b3c3 h2h1 f1e2 c7e7|1032|
36DvM|5k2/8/4K1R1/3pN3/p2P2p1/r7/6r1/8 b - - 3 48|a3b3 e5d7 f8e8 g6g8|1181|endgame,mate,mateIn2
02MlO|r1b5/1pp4p/p2p2pk/3Pr3/1PP5/4q1P1/PQ1N2P1/R4R1K w - - 1 23|d2f3 e5h5 f3h4 e3g3|1295|kingsideAttack,pin,skewer
4mc4p|4r1qk/1ppb1pp1/p4n1p/3p4/1n1P4/2PQNN1P/PPB2PP1/4RK2 w - - 12 22|c3b4 d7b5 d3b5 a6b5|1178|pin
8HfE1|3k2N1/p4p2/3Q4/1p6/8/1PP4P/1P2r1PK/5q2 b - - 4 42|d8e8 g8f6 f1f6 d6f6|1159|endgame
7s6M0|r7/ppp3pQ/4k1B1/3Nq3/3n2bP/8/PP3P2/2R2RK1 w - - 4 23|d5e3 d4f3 g1h1 e5h2|1295|mate,mateIn2
7ojTA|7k/pp1Q3p/2p3pP/3p4/6N1/3B4/6r1/3RK2q w - - 17 39|d3f1 h1h4 g4f2 h4f2|1268|attackingF2F7,endgame,mate,mateIn2
4oqrE|1b6/8/PB6/7p/2p1pN1P/1k1bK3/8/8 w - - 2 45|f4h5 c4c3 a6a7 b8a7 b6a7 c3c2 e3f4 c2c1q|1136|advancedPawn,endgame,promotion,sacrifice
97kRK|1r2nrk1/5ppp/1q2p3/p2p2P1/3P1B1P/bBP2Q2/P4P2/KR5R w - - 2 23|b3a4 a3b2 b1b2 b6b2|1182|mate,mateIn2
1M8Ku|rn2kb1r/pp3ppp/2p1p3/4Pb2/3PP2q/2P5/PP4PP/R1BQKBNR w KQkq - 1 9|g2g3 h4e4 e1f2 e4h1|976|fork
0SYiy|r2b1r2/pp1q1pkp/3Pp1np/2p1P3/2P5/2N1QN1P/PP4P1/R4RK1 w - - 2 18|e3c5 d8b6 c5f2 b6f2|1071|pin
4Nh4Y|rn3rk1/1b1q1ppp/p2b1n2/1p1P4/2pQ1p2/P1N2N2/BPP3PP/R1B2RK1 b - - 1 15|b7d5 c3d5 f6d5 d4d5|1099|
4L9gi|r5k1/pp3Bp1/1bpp4/8/1P1Pr1q1/5NPn/P1N3QP/5R1K b - - 0 24|g8f7 f3e5 f7g8 e5g4|1278|discoveredCheck,doubleCheck
1Ku8b|8/p1q1rpk1/1rP3p1/4p2p/8/8/P1QR1PPP/3R2K1 w - - 1 33|d2d7 e7d7 c6d7 c7c2|1181|endgame
9x2IV|8/1p5p/6p1/3k1p2/1KN1bP2/1P4P1/1R5P/r7 b - - 8 33|a1d1 c4e3 d5d4 e3d1|1155|endgame,fork
0RuqZ|8/2k1r1p1/2p3B1/p3r3/P2p4/1P1Nn1P1/2P4P/4R1K1 b - - 3 34|e3c2 e1e5 e7e5 d3e5|1229|endgame
8hivt|r4rk1/ppp2pp1/2n2q1p/8/3PP1b1/2P2N2/PP3PPR/R2QKB2 w Q - 1 11|h2h4 g4f3 d1f3 f6h4|1192|capturingDefender
5ErDi|rn1qrk1Q/pp1b1p2/4p1p1/2pnp1P1/4N3/5P2/PPP5/R3KBNR b KQ - 2 18|f8e7 h8f6 d5f6 g5f6 e7f8 h1h8|1268|mate,mateIn3,sacrifice
4nQuC|r4rk1/pp1n2pp/1qp2np1/3pN3/3P1BP1/1QP1P2P/P4P2/R4RK1 b - - 2 16|f6e4 e5d7 b6b3 a2b3|1271|fork,hangingPiece
67hXf|6k1/1r3p1p/4p1p1/8/1pNP3P/r1n1P1P1/1R3P2/2R3K1 b - - 1 36|h7h5 c4a3 b4a3 b2b7|1232|endgame
5Exjb|r1bqk2r/1p3ppp/p3p3/3pP2n/7P/1QPB3R/PP1N2P1/2KR4 b kq - 0 16|h5f4 b3a4 c8d7 a4f4|1157|fork
5dcqw|2kr2nr/p4ppp/2pb4/5q2/8/2Np1N1P/PP1B1P2/R2Q2RK w - - 8 22|a1c1 f5h3 f3h2 h3h2|1031|kingsideAttack,mate,mateIn2
4nEem|6k1/5pp1/p3pn2/1r1p2NP/3q4/b7/P1R1QP2/1K1R4 w - - 0 33|e2b5 d4d1 c2c1 d1c1|1086|hangingPiece,mate,mateIn2
5D0ta|4Rb2/5pk1/5Np1/4p1P1/5n1P/3p1K2/8/8 w - - 0 42|e8e5 d3d2 f3f4 d2d1q|1189|advancedPawn,endgame,promotion
9wmNe|r4rk1/3pn1pp/pb1qpp2/1p6/1P6/P1QBPP2/1BP2P1P/3R1RK1 b - - 1 17|a8c8 d3h7 g8h7 d1d6 c8c3 b2c3|1136|discoveredAttack
0rzPb|5rk1/2p1nrp1/2p2q1p/2Bpp3/4P1Q1/P6P/5PP1/R4RK1 b - - 1 25|f8c8 c5e7 f6e7 g4c8|1120|capturingDefender
03BWU|r3r1k1/p4p2/3p2pp/2p5/Pp3qPP/1N1RnP2/1PP1Q3/1K2R3 b - - 5 24|d6d5 d3e3 e8e3 e2e3 f4e3 e1e3|1147|
5FzP2|1r3rk1/1pp2pp1/p2p3p/3P1Nq1/1P6/P1NQn1P1/1K5P/1B3R2 b - - 0 30|e3f1 f5e7 g5e7 d3h7|1134|clearance,kingsideAttack,mate,mateIn2,sacrifice
2CxHE|rn1qkb1r/ppp2pp1/3p4/4N2p/2BpP1bR/2N5/PPP2P2/R1BQK3 b Qkq - 1 10|g4d1 c4f7 e8e7 c3d5|1238|attackingF2F7,mate,mateIn2
9Xrss|4rr2/pp4kn/3p1q1p/3P2p1/8/3QB2P/PPP3P1/R5K1 b - - 4 25|f6b2 e3d4 b2d4 d3d4|1148|fork
8j9mj|rn1qkbnr/ppp2ppp/6b1/4p3/2B1N3/1Q6/PPPP1PPP/R1B1K1NR b KQkq - 5 6|g6e4 c4f7 e8d7 b3e6|1158|attackingF2F7,mate,mateIn2
0SdZ2|2r1b1k1/7r/p2p1p1q/1p1P1Pp1/2n1P1P1/1BN1R2R/P4KQ1/8 b - - 2 33|h6h3 e3h3 h7h3 g2h3|1131|
8FR0I|8/2R5/6kp/2pBp3/2PnP3/3K2P1/6r1/8 w - - 3 48|c7c5 g2g3 d3d2 d4b3 d2e2 b3c5|1104|endgame,fork
674xR|rnb1k2r/pp1p1ppp/4p3/6B1/1b2n3/4PNP1/PqPN1PBP/1R1QK2R b Kkq - 5 9|b4d2 f3d2 b2c3 g2e4|1155|discoveredAttack
3YDY0|r2qkb1r/ppp2ppp/2N5/3n1b2/Q3p3/2N4P/PP3PP1/R1B1KB1R b KQkq - 0 11|b7c6 a4c6 f5d7 c6d5|1030|interference
65q3n|8/8/2kb1P1R/1p6/2p5/2n2K2/8/8 b - - 0 61|c3d5 f6f7 c6d7 h6d6 d7d6 f7f8q|1218|advancedPawn,attraction,discoveredAttack,endgame,promotion
2EZcW|r1r3k1/5ppp/p3b3/Qp2pq2/8/5P2/P2RB1PP/K2R4 b - - 2 26|h7h6 d2d8 g8h7 e2d3|1267|pin
70HN1|r5r1/ppk4p/2p2p2/P3b3/2P4N/6PK/1P1B1q1P/R2QRB2 w - - 0 29|d2e3 g8g3 h2g3 f2g3|1174|mate,mateIn2,sacrifice
00AdI|3r4/4kp1p/1PQ1p1p1/p3b3/1p2P2P/1P6/6PK/8 w - - 1 36|h2h3 d8d3 g2g3 d3g3 h3h2 g3c3|1263|discoveredAttack,discoveredCheck,endgame
70rHR|3r1r2/p1k3qp/2b3p1/1pP1R3/5P2/1QP5/P5PP/4R1K1 b - - 2 27|f8f4 e5e7 d8d7 e7g7|991|fork
0sba0|r3rk1Q/ppq2pb1/6p1/3pp1B1/4b3/2P2RP1/P4PK1/7R b - - 5 26|g7h8 h1h8 f8g7 g5f6|1292|mate,mateIn2
67qgK|2R5/5pk1/3q2pp/1p6/4rP2/P1Q4P/6PK/8 b - - 2 38|d6f6 c8g8 g7g8 c3f6|1161|deflection,endgame,pin
5dbOU|4k3/p3B3/3P1R2/2p3P1/4r3/P5K1/1P1p4/8 w - - 0 43|f6f1 e4e1 f1e1 d2e1q|1231|advancedPawn,endgame,promotion
5ELpD|r2b1rk1/2p1n1pp/p2p4/3N1p1q/4PP2/3Q1P2/PPP4P/2KR2R1 b - - 3 18|e7d5 d3d5 h5f7 d5a8|1129|fork
7QcbY|8/6k1/p5p1/8/p7/1r4n1/2RR2P1/6K1 w - - 1 45|c2c6 b3b1 g1f2 g3e4 f2e2 e4d2|1156|endgame,fork
5CqTQ|k3r3/3q2pp/p1p5/P2n1P2/2R3P1/3P3P/4Q1K1/R7 w - - 3 31|c4e4 d5f4 g2f3 f4e2|1129|endgame
03JlF|5rk1/2p3p1/p1q1pn1p/1p2p3/4P2P/1QP2N1P/PP4P1/3R2K1 w - - 1 27|f3e5 c6c5 d1d4 c5e5|1125|endgame,fork
8gwgA|5r1k/pp3rpp/8/2p1Q3/3q4/7P/PP4P1/2R1R2K w - - 8 25|e5c5 f7f1 e1f1 f8f1 c1f1 d4c5|1051|endgame
6zPrU|8/1p1r4/2p3k1/6p1/2P2n2/2Q5/1P3PPK/8 w - - 4 36|g2g3 d7h7 h2g1 f4e2 g1g2 e2c3|1169|endgame,fork
7rxDh|3r2k1/6p1/7p/p1rNp3/2P1P3/3K2P1/7P/R7 b - - 4 33|d8c8 d5e7 g8f7 e7c8 c5c8 a1a5|1105|endgame,fork
1mpIa|7k/7p/5qPQ/5p2/5P2/r5NK/6P1/8 b - - 0 48|f6g6 h6f8 g6g8 f8a3|1112|endgame,fork
7rvjS|rR6/P1p5/1b6/4pp2/R6p/5Pk1/4K1P1/6r1 b - - 12 47|a8a7 b8g8 g3h2 a4h4|1285|deflection,endgame,mate,mateIn2
4KjTO|r1b2rk1/pp1nqppp/2n5/4P3/3B4/5N2/PP3PPP/R2QKB1R w KQ - 1 12|f1b5 e7b4 d4c3 b4b5|1274|fork
5hWAk|7k/2p3p1/5p1p/5K2/3r1P2/1Q4P1/4R3/6q1 b - - 11 38|g1d1 e2e8 h8h7 b3g8|1109|endgame,mate,mateIn2
9YUFm|4r3/Q4p1k/p1p2Pnp/3r1Rp1/NP2q3/7P/P5P1/5R1K b - - 2 39|d5f5 a7f7 h7h8 f7g7|1131|mate,mateIn2
2FEcH|2kr4/ppp5/2b5/4B3/5p2/P2P1Pr1/1PP2K2/R4R2 w - - 3 24|f1g1 g3f3 f2e1 f3e3 e1d2 e3e5|1261|endgame,fork
1oiM9|7r/p1p5/8/1ppkP1p1/3P2p1/2P3Br/PP4K1/5R1R w - - 0 25|f1f5 h3h1 e5e6 d5e6|983|endgame
99axe|rnb5/pp2kNpp/4pn2/1Bb5/5B2/2N5/PPP2PPP/2K4R w - - 1 15|f4d6 c5d6 f7d6 e7d6|1244|
376MA|r1bqkb1r/pp1p1ppp/2n1p2n/8/2B1P3/5N2/PB1N1PPP/R2Q1RK1 b kq - 3 8|f8e7 b2g7 h8g8 g7h6|1111|fork
65CGn|Rr4k1/2q2ppp/3p4/8/Q1p5/3bP3/5PPP/5RK1 b - - 2 31|d3f1 a4e8 b8e8 a8e8|1135|backRankMate,endgame,mate,mateIn2,sacrifice,xRayAttack
8H7k7|5rk1/3R1p2/2P1p1p1/1p2P2p/1Pq2Q1P/6P1/5PK1/8 w - - 1 42|c6c7 c4c6 g2h2 c6d7|1160|endgame,fork
0REHo|b2r1rk1/4bppp/pnp1p3/2p5/2P5/1NqPBP1P/P2N2P1/R2QR1K1 w - - 4 20|e3c5 e7c5 b3c5 c3d4 g1h1 d4c5|1154|fork
6xbsQ|rnb2r1k/pp4pp/2p5/6q1/2BpPN2/5QP1/PPP3P1/R3K2R b KQ - 4 18|c8g4 f4g6 g5g6 f3f8|1268|discoveredAttack,kingsideAttack,mate,mateIn2,pin
97NUZ|8/2Q3pk/1P5p/r3p3/2Pq4/7P/3p1PP1/3R2K1 w - - 0 35|b6b7 a5a1 d1a1 d4a1 g1h2 d2d1q|1243|advancedPawn,endgame,promotion
98o9o|6q1/4r3/2p2k2/2Pp1p1p/1P1P3P/4PKP1/1Q6/1R6 w - - 1 44|b2f2 g8g4 f3g2 g4e4 g2h2 e4b1|1189|endgame,fork
1LLK5|1r1qnrk1/1p1b1pbp/p2p2p1/2pPn3/2P1P3/2N2N1P/PP2B1P1/R1BQ1RK1 w - - 5 15|c1g5 e5f3 f1f3 d8g5|1061|kingsideAttack
8hFBS|r2qk2r/pppbn1pp/2n2p2/2b1p3/2B4N/1P2P2P/PB1P1PP1/RN1QK2R b KQkq - 4 9|e7f5 d1h5 g7g6 h4g6|1281|
96i7r|6r1/4kq2/pp1n1b1R/2pPp2Q/P1P1Pp1p/2BB1P2/5K2/8 b - - 9 37|f7g7 h6h7 g7h7 h5h7|1118|pin
6xCnn|r4r1k/pp5p/4p1p1/P1Q1p3/3pP3/2PP1q1P/1P2RP2/RN4K1 w - - 1 24|e2c2 f3d1 g1g2 d1c2 c5e5 h8g8|1177|fork
8Ha8Z|2r5/p7/b3k3/2p1p1p1/4Pp1p/NPRP1P1P/P5PK/8 w - - 6 39|b3b4 c5b4 c3c8 a6c8|1214|endgame,fork
3wVSc|r1q1k3/pppb2Q1/5N1p/3Pnp2/8/2P5/P1P3PP/6K1 b - - 2 24|e8d8 g7f8 d7e8 f8e8|1170|endgame,mate,mateIn2
9xnDs|8/p1p5/PpPp4/1P2pk2/2P2b2/5P2/6Np/7K b - - 1 42|f4g3 g2e3 f5f4 e3d5 f4f3 d5c7|1225|endgame
03U7I|5r1k/r2n1p1p/p2pb1p1/1p6/3qP1N1/P2B1Q2/1P4PP/R4R1K b - - 5 21|d7e5 f3f6 h8g8 g4h6|1113|kingsideAttack,mate,mateIn2
1mKyz|6k1/5p2/p3q2p/1p1p2p1/3P1n2/PBP2Q1P/1P1N1PP1/3Rr1K1 w - - 1 29|d1e1 e6e1 d2f1 f4e2 f3e2 e1e2|1125|endgame,fork
7qRpO|2R5/5p1k/4p2p/p3N1p1/7K/P3Q2P/1P3Pq1/7r w - - 0 35|h4h5 h1h3 e3h3 g2h3|1206|endgame,fork,mate,mateIn2
2Fhkn|2kr3r/1pp2p2/p2b3p/6p1/2Npn3/7P/PPP1BPP1/R2R2K1 w - - 4 26|d1d4 d6h2 g1h2 d8d4|943|discoveredAttack
2E0qY|r2qk2r/pp3ppb/5b1p/4p3/Q5P1/1P3N1P/P3BP2/R3K2R b KQkq - 1 19|d8d7 e2b5 d7b5 a4b5|1002|pin
6Wk5f|2kr1b1r/ppp1pppp/2n5/5q2/2PP4/5B2/PP3PPP/R1BQ1RK1 b - - 0 10|c6d4 f3g4 e7e6 g4f5|1208|pin
3YSGl|r2qk2r/pbp1bp2/1p5p/4P1pQ/2n2p2/1B5P/PPP3P1/RNB1R1K1 w kq - 1 15|b3c4 d8d4 g1h1 d4c4|1135|fork
68Iht|8/7p/1p1R4/p3p1pk/2B2r2/1P3P1P/P5K1/4b3 b - - 0 31|f4d4 c4f7 h5h4 d6h6|1130|endgame,mate,mateIn2
2Edc2|r1bqk2r/1pp2ppp/p1p5/2b3B1/4n3/2PP4/PP3PPP/RN1QKB1R w KQkq - 0 8|g5d8 c5f2 e1e2 c8g4|1151|attackingF2F7,mate,mateIn2
00AB1|8/7Q/3p1kp1/1p6/2b5/2P4P/5PPK/4q3 b - - 8 36|e1c3 h7h8 f6e6 h8c3|1107|endgame,skewer
0UAX1|r4rk1/pbpnqpbp/1p3np1/1N1Pp1B1/2P1P3/3B1N2/PP4PP/R2Q1RK1 w - - 7 13|b5c7 e7c5 g1h1 c5c7|1099|fork
01wS5|b5rk/6p1/qNpQR2p/5p2/3P4/5P2/1P4PP/6K1 b - - 1 32|a6b6 e6h6 g7h6 d6h6|929|endgame,mate,mateIn2,sacrifice
6YoOL|7r/5R2/2k1P1P1/5P2/2pP1b2/8/PP4R1/1K6 w - - 3 44|g6g7 h8h1 g2g1 h1g1 b1c2 g1c1|1136|endgame,mate,mateIn3,operaMate
8jhAp|4r3/p2q1p1k/2p1r1pB/3p3P/1P1Pn1Q1/P7/2P3P1/R4R1K w - - 1 29|h6f4 e4f2 f1f2 e6e1|1266|clearance,kingsideAttack,sacrifice
35bca|rn2r1k1/ppp2ppp/3b4/3n4/3P4/N1P4q/PP2BPNP/R1BQR1K1 w - - 1 15|e2f3 h3h2 g1f1 h2h1|1100|kingsideAttack,mate,mateIn2
0ve9z|3r1r1k/p5pp/1p3n2/q7/2P1NpPP/1P3P2/P1Q3K1/4R2R w - - 5 31|e4f6 d8d2 e1e2 d2c2|1156|fork
1KGvW|4r1k1/ppp2p1p/3p2p1/1P6/2Pb4/3PN3/P4PPP/4R1K1 b - - 2 25|g8g7 e3f5 g7f8 e1e8 f8e8 f5d4|1261|discoveredAttack,endgame
3xUHi|5q1k/p3Q1pp/1p6/2r2Nr1/2P5/1P6/P5P1/5RK1 b - - 4 29|c5f5 e7f8 f5f8 f1f8|1056|backRankMate,endgame,mate,mateIn2,xRayAttack
9x90g|2r5/3n2p1/p4pp1/Rk1pp3/1P1P2PP/3K1PB1/2P5/8 b - - 4 33|b5b4 g3e1 c8c3 e1c3|1275|endgame,mate,mateIn2
2cTMm|2kr4/2q2pp1/p5p1/1p1B2P1/3P4/3n1PP1/PP1B4/R2K3Q w - - 0 23|d5e4 d3f2 d1e2 f2h1|1131|fork
36kfc|4k3/p3P3/2P1K3/3B3p/P7/8/8/3r4 b - - 2 52|d1e1 e6d6 e1e7 c6c7 e7d7 d6c6 d7c7 c6c7|1282|advancedPawn,defensiveMove,endgame
673JT|8/6k1/2P5/3r2B1/8/5PK1/8/8 w - - 0 60|c6c7 d5g5 g3f4 g5c5 c7c8q c5c8|1197|endgame,hangingPiece
2Ej8k|1br2rk1/pbqn2pp/1pp1pp2/4N3/1PPPp3/P3P3/1B2BPPP/1QRR2K1 w - - 0 18|e5d7 c7h2 g1f1 h2h1|991|kingsideAttack,mate,mateIn2
0uBSb|1r5r/pPp1k1p1/2Bq3p/2bKp3/5p2/2NP4/PPP1Q1PP/R1B2R2 w - - 6 21|d5c4 d6d4 c4b5 d4b4 b5a6 b4b6|1070|mate,mateIn3
4nAHS|2r3k1/1r2bpp1/p1q4p/4p3/8/2P1B2P/P1QR1PPK/3R4 b - - 1 24|c6c3 d2d8 e7d8 d1d8 c8d8 c2c3|990|deflection,sacrifice
7QfiP|5r2/8/1pkb1p2/1b1p4/3P4/2P4r/PPQ2P2/RN1R2K1 w - - 0 30|b1a3 f8g8 c2g6 g8g6|1226|mate,mateIn2,pillsburysMate
2F4ro|1rr3k1/K1p2ppp/8/2P5/3N1P2/2PbP1P1/3N2BP/2B4R w - - 1 25|d4c6 b8a8 a7b7 d3a6|1142|mate,mateIn2,morphysMate
8ix9E|r3kb1r/ppq2ppp/2n1b3/1B1pN3/3P4/5Q2/PP3PPP/R1B1K2R w KQkq - 2 12|c1f4 c7a5 f4d2 a5b5|1221|fork
3xdFK|4k3/5p1p/1R2pBp1/6P1/1KP1b3/3r4/8/8 b - - 2 47|d3d1 b6b8 e8d7 b8d8 d7c6 d8d1|1085|endgame,skewer
7R3Zu|r5rk/ppp1q2p/5p2/3p4/1P4b1/2QBP1P1/1P5P/R3KR2 w Q - 0 22|f1f6 e7e3 d3e2 e3e2|955|mate,mateIn2
8gQGT|r1b1k1nr/3p1ppp/p3pq2/1pb5/3nP3/P2P1N2/BP3PPP/RNBQR1K1 w kq - 3 11|c1g5 d4f3 d1f3 f6g5|1123|kingsideAttack
37Wcu|5rk1/5p1p/1p2p1p1/4bq2/2Q5/2N3P1/PP3PPn/2RRK3 w - - 9 23|c4e4 e5c3 c1c3 f5e4|1178|
0QtoB|5r1k/pp3rp1/2p1p2B/3n1p2/4q3/6RQ/PP4PP/5RK1 b - - 0 31|g7h6 h3h6 f7h7 h6f8|1193|deflection,mate,mateIn2
02Jv8|1r4k1/p2R2pp/1pN1p3/8/8/8/bP3PPP/6K1 b - - 0 26|b8c8 c6e7 g8f8 e7c8|841|endgame,fork
2fPuc|2q4r/1p4k1/6p1/p2pN1p1/Pn1P4/1P6/1R1Q1PK1/8 w - - 1 31|d2g5 c8h3 g2g1 h3h1|1194|endgame,mate,mateIn2
99Shc|2k3r1/pppn3r/4pp1p/2P2B2/1P1P1b2/P1B2b2/5PPP/R2Q1RK1 b - - 0 21|f3d1 f5h7 g8g2 g1g2|1286|hangingPiece
0vJmn|r3kb1r/4nppp/pqn1p1b1/3pP3/B7/1N3N2/PPP2PPP/R1BQK2R w KQkq - 0 12|c1e3 b6b4 d1d2 b4a4|1297|fork
0SbHv|R7/8/5p2/5pk1/1n6/5KpP/p2R1P2/r7 w - - 0 41|f2g3 a1f1 f3g2 a2a1q a8a1 f1a1|1200|advancedPawn,clearance,endgame,promotion
5GAzk|N3r1k1/pp3pp1/2pp3p/8/4n2q/1BP4b/PPQ2PR1/R1B3K1 w - - 2 22|c1e3 h3g2 g1g2 h4g4|1287|attraction,kingsideAttack
5FGar|2r3k1/1p3p1p/p3p1pb/2Pp1nq1/1P1P4/4PQP1/3N1PKP/1R3R2 w - - 7 33|h2h4 f5h4 g2h2 h4f3|1194|pin
2DDLG|3rr1k1/Qp3pp1/7p/8/1Pq5/P7/1R3PPP/5RK1 w - - 0 28|a7b7 c4f1 g1f1 d8d1|1088|attraction,endgame,mate,mateIn2,sacrifice
9wL6X|6k1/7p/4p1p1/rP2b3/P1q5/3R4/6PP/5Q1K b - - 0 32|a5a4 d3d8 g8g7 f1f8|976|dovetailMate,endgame,mate,mateIn2
1Kgl3|r6k/3p4/bp1b4/p2P1pR1/2P4r/1P4P1/6K1/R7 b - - 1 31|h4g4 a1h1 g4h4 h1h4|1137|endgame,mate,mateIn2
4NIFN|r1bqk2r/ppbp1ppp/4pn2/4n3/4PP1P/1NP1B1Q1/PP4P1/RN2KB1R b KQkq - 0 11|f6e4 g3g7 d8f6 g7f6 e4f6 f4e5|1144|
0uSeY|5rk1/pqr1RQpp/1p6/2P2R1P/3N4/6P1/P4P2/6K1 b - - 0 29|f8f7 e7e8 f7f8 f5f8|981|endgame,mate,mateIn2
2F4MU|r6k/1p3ppn/2p5/3p4/3B3Q/3q4/PP3PPP/R5K1 b - - 2 24|a8a2 h4d8 h7f8 d8f8 h8h7 f8g7|1144|endgame,mate,mateIn3
9XaQM|rn2r1k1/pp3pp1/2p2q1p/3pb3/1P1P2b1/P1NB1N1P/5PP1/R2QK2R w KQ - 0 15|h3g4 e5d4 e1f1 d4c3|1124|discoveredAttack,discoveredCheck
7QbPV|8/p1pnk1pp/2p1p3/2p5/NrP1P3/PP3P2/6PP/2KR4 b - - 0 19|b4b3 d1d7 e7d7 a4c5 d7d6 c5b3|1158|attraction,endgame,fork
2gBVR|4r1kR/pp3pp1/2p5/6B1/3P4/2PB2QP/1P4PK/q3r3 b - - 2 25|g8h8 g3h4 h8g8 h4h7 g8f8 h7h8|898|endgame,mate,mateIn3
5grQf|6k1/5pp1/4p2p/4P3/1p3P1P/5BP1/2r1r3/R4NK1 b - - 1 35|e2f2 a1a8 g8h7 f3e4 g7g6 e4c2|1154|endgame,fork
2cxza|1Q2kb1r/2pq1ppp/4pn2/2Pp4/r7/P3P3/5PPP/RN2K1NR b KQk - 2 13|d7d8 b8b5 f6d7 b5a4|1026|fork,pin
2dwYC|r2r1q1k/1b4pp/p2p1p2/np2p1B1/4P1Q1/P1P4R/B4PPP/5RK1 b - - 1 22|f6g5 h3h7 h8h7 g4h5|1198|attraction,kingsideAttack,mate,mateIn2,sacrifice
2FHuA|2k5/1p5p/2n2p2/6p1/2P5/PPQ3R1/4rqPP/1R5K w - - 2 38|c3f3 e2e1 b1e1 f2e1 f3f1 e1f1|999|endgame,mate,mateIn3
00CtS|Q5k1/5q2/p2p4/b1p1pr2/P7/6P1/4KP1R/8 b - - 3 38|g8g7 a8h8 g7g6 h8h6|967|endgame,mate,mateIn2,swallowstailMate
0ubBL|r5k1/p2nbrp1/2q2nQP/1pp1p3/3p4/P2P2P1/1PPB1P1N/R3R1K1 b - - 0 26|d7f8 h6h7 g8h8 g6f7|1180|advancedPawn,deflection,kingsideAttack
4p9DS|8/6k1/4Kp2/3BbPp1/3rR1P1/8/8/8 w - - 19 64|e4e5 f6e5 e6e5 d4g4|1197|endgame
1LJkI|r1b2r2/2q1bppk/p2ppn1B/1p4Qn/3NP1P1/2NB4/PPP2P1P/R4RK1 b - - 0 16|g7h6 e4e5 h7h8 g5h6|1275|deflection,discoveredAttack,discoveredCheck
6WQEq|3R4/5pk1/6p1/8/5P2/pb6/7K/8 w - - 0 55|d8d3 a3a2 d3b3 a2a1q|1149|advancedPawn,endgame,promotion
8HGf5|3rr1n1/1pp2k2/p2Nn3/4P1q1/P1P5/8/1PB3PP/R4RK1 b - - 1 25|f7g7 f1f7 g7h8 f7h7|1275|mate,mateIn2,operaMate
8hJfH|4r3/2pk1Np1/3p3p/1pb2b2/3P4/2P5/PP3PPP/R1B2K2 w - - 0 21|d4c5 f5d3 f1g1 e8e1|916|backRankMate,endgame,mate,mateIn2
8h0ts|4k1r1/4b2p/pqp1PRp1/4p3/8/2N5/PPP4P/1K1Q4 b - - 0 26|e7f6 d1d7 e8f8 d7f7|1143|endgame,mate,mateIn2
38etU|6rk/6rp/bq1p1Q2/2p2P2/ppP1P2R/b2P3P/B5P1/1R4K1 b - - 8 32|b6c7 h4h7 h8h7 f6h4|1138|attraction,kingsideAttack,mate,mateIn2,pin,sacrifice
0SS1c|6rk/4q2p/p6Q/1pp2p2/8/1P5P/P4RP1/7K w - - 0 39|f2f5 e7e1 h1h2 e1g3 h2g1 g3g2|1126|endgame,mate,mateIn3
4MY0F|5b1k/1q3Qpn/p2pP2p/1p1P4/3B4/2Nb2pP/PP4P1/6K1 b - - 1 32|b7e7 d4g7 f8g7 f7e7|1105|deflection,kingsideAttack
2FYZH|r1bR4/pp3pkp/q5p1/7r/8/P1Q1P3/5PPP/1R4K1 b - - 5 22|a6f6 d8g8 g7g8 c3f6|1122|deflection
3YGRo|r3k2r/1bqp1p2/1pnn4/3QB3/2B5/2P3P1/P1P2P1P/R4RK1 b kq - 0 17|c6e5 d5e5 e8f8 e5h8|1129|fork
8Iqwo|3r2k1/p1qn1ppp/1p6/2bQ4/8/5N2/PP3PPP/R4RK1 w - - 0 19|d5c4 c5f2 f1f2 c7c4|940|discoveredAttack
4oEw9|2r1k3/3p2rB/pp2p1P1/4P2p/5Q2/8/PbqR1P2/4RK2 b - - 3 28|c2c4 f4c4 c8c4 d2b2|1295|
670dn|3B4/6k1/6p1/8/5R1P/3n2P1/3r1PK1/8 w - - 3 42|f4f3 d3e1 g2h3 e1f3|1077|endgame,fork
66LZy|8/p7/bp4pp/8/4kP1P/P2p2P1/1P1R1K2/3Br3 b - - 2 36|e1h1 d1f3 e4d4 f3h1|995|endgame,fork
4M9W1|r4r2/ppk2bpp/q1n5/8/3P1QP1/2P4P/P4P2/1R2R1K1 b - - 9 21|c7d8 f4d6 d8c8 d6f8|1156|fork
35QiK|r7/3k1p2/p1b1B3/1pPpP1Qp/1P6/P5K1/4q3/R1B5 b - - 0 28|d7e6 g5f6 e6d7 f6d6 d7c8 d6c6|1155|deflection,endgame
5Dq1y|rnb1k2r/3pnp1p/p5q1/1Pb5/4PR2/1BN5/PPP1Q1PP/R6K b kq - 0 16|c8b7 b3f7 g6f7 f4f7|874|attackingF2F7,fork
8GytI|rnbq1rk1/pppp1ppp/8/4P3/4n3/2PB1N2/P1PB1PPP/R2QK2R b KQ - 2 8|e4c5 d3h7 g8h7 f3g5 h7g8 d1h5|1286|attraction,clearance,kingsideAttack,sacrifice
035s2|1k4r1/ppq4P/2nbQ3/3p2r1/3P4/1NP3N1/PP3P2/R4RK1 b - - 0 24|g5g3 f2g3 c7h7 e6d6|1055|
3xEb2|2kr1br1/ppp2p1p/3pq3/7p/2NpPQ1P/3P2P1/PPP2P2/R3K2R w KQ - 0 16|e1c1 f8h6 f4h6 e6h6|1186|pin
9YYus|6r1/1p3qbk/5p2/2pPpP1p/1nP1N1QP/pP6/P4P2/1BK3R1 w - - 0 31|g4g3 g7h6 c1d1 g8g3|1105|discoveredAttack
7RTnZ|r6k/1p5p/3p2p1/pN1QR3/8/P5P1/1P3K1q/3R4 w - - 0 27|d5g2 a8f8 f2e3 h2g2|1135|deflection,endgame,pin
385Ua|2kr3r/1p1nbpp1/pq1p1n1p/4pP2/6PB/2N5/PPPQBP1P/2KR3R w - - 4 14|c3d5 f6d5 h4e7 d5e7|1120|
37xDC|5r2/p2Q2pk/7p/2pPp3/1p5q/3P1rN1/PP3PK1/R4R2 w - - 5 28|d7h3 f3f2 f1f2 f8f2 g2f2 h4h3|1260|
03bzH|2kr2nr/ppp2ppp/3b4/1P2q3/P1QN2b1/4P3/3N1PPP/R1B2RK1 w - - 1 14|d2f3 g4f3 d4f3 e5a1|1264|
4mf6l|3rk3/3n1ppp/2Q5/2bN4/1rB1PB1q/5P2/PP3P1P/R2R2K1 w - - 3 24|d5b4 h4f2 g1h1 f2f3|1142|kingsideAttack,mate,mateIn2
8iNXD|3r2k1/p3pp1p/2p3p1/7P/4P1P1/2q5/PPPb4/1K1Q1B1R w - - 0 23|b2c3 d8b8 f1b5 b8b5 b1a1 d2c3|1081|endgame,mate,mateIn3,queensideAttack
357r9|1q4k1/3b1ppp/4pn2/p2pN3/P1p5/2P5/2B1QPPP/6K1 b - - 1 24|b8b2 c2h7 g8h7 e2b2|1271|discoveredAttack,endgame
2E9Xy|r1bqkb1r/ppp2p2/4pn1p/3p4/3P3p/2N2N2/PPP1QPPP/R3KB1R b KQkq - 1 9|f8b4 e2b5 e8e7 b5b4|917|fork
8ikTN|5r1k/Q5p1/1p5p/2p5/P4P2/7P/1q4P1/6RK b - - 0 32|f8f4 a7b8 h8h7 b8f4|1165|endgame,fork
4MGqY|2r3rk/1pq2ppp/3b4/1p1Pp3/1P2P1Q1/7R/2P2PPP/2n3K1 b - - 3 29|c7c2 h3h7 h8h7 g4h5|1178|attraction,kingsideAttack,mate,mateIn2,sacrifice
5CnAM|4kr2/ppp1qpQ1/1b5R/5P2/1P2N3/2P2K2/r4PP1/8 b - - 2 38|e7d7 e4f6 e8e7 f6d7|1117|fork
4MXk2|r7/pp2kpp1/1q1ppb2/2p5/2P1b3/PP2B3/2P1NP1Q/2KR4 b - - 0 25|f6e5 h2h4 e5f6 h4e4|1157|fork
9YJSH|r2qk2r/ppp2ppp/2n5/8/1B1P2b1/4Pp2/PP2BPPP/R2QK2R w KQkq - 0 11|e2f3 g4f3 d1f3 c6b4|1288|
5h5Am|6k1/3bn1pp/3P4/1p3p2/8/1r4P1/5PBP/5RK1 b - - 0 27|e7c6 g2d5 g8f8 d5b3|1186|endgame,fork
4oyvt|2r5/pp2k1Rp/3pp3/b7/2p1Nr2/P4P2/4RPKP/8 b - - 3 29|f4f7 g7f7 e7f7 e4d6 f7f6 d6c8|1125|attraction,endgame,fork
9ye2a|8/ppk5/3p4/5r1p/PPn5/2N3P1/2P3KP/3R4 w - - 1 32|c3d5 f5d5 d1d5 c4e3 g2f3 e3d5|1165|attraction,endgame,fork,sacrifice
9WXYg|8/p4ppk/3Q3p/2n3q1/2N5/K1P3P1/PP5P/8 w - - 12 40|b2b4 g5c1 c4b2 c1c3|971|endgame,mate,mateIn2
3YqYo|6k1/2p2p2/5BP1/1QP4p/5K2/5PP1/4r1q1/8 b - - 0 38|e2e6 b5b8 e6e8 b8e8|1005|endgame,mate,mateIn2
1MzkF|r1b1k1nr/p1pp1ppp/2p5/4q3/8/2N5/PPP3PP/R1BQ1BKR w kq - 0 11|f1c4 e5c5 g1f1 c5c4|1219|fork
0ukTW|2r5/k6p/P3pp2/1P1p3b/5P2/4P2P/3K2P1/R7 b - - 0 29|c8c5 b5b6 a7b6 a6a7|1157|advancedPawn,endgame
9vX42|3q4/p2Rk1bB/1p2pp2/3b3Q/1n6/6P1/1P3PP1/K1R5 b - - 0 27|e7d7 h5f7 d7d6 f7g7|1015|fork
6X8yT|8/p1R5/1p2pppk/8/4N3/P3KB1q/1P6/8 b - - 0 42|f6f5 c7h7 h6h7 e4g5 h7g7 g5h3|1261|attraction,endgame,fork,sacrifice
38aU2|7r/4k3/p1b1p1p1/1p2P1N1/2pP2P1/4K3/PP6/5R2 b - - 3 32|h8f8 f1f8 e7f8 g5e6|1216|attraction,endgame
2EnRz|r3r1k1/1b3pp1/p4n1N/2ppq3/7B/2PB1Q1P/PP3PP1/5RK1 b - - 0 20|g7h6 h4f6 e5f6 f3f6|1139|
1mRHk|2r2rk1/3R1pp1/1n2p2p/pNp1P3/2P2P2/4P3/R5PP/6K1 w - - 6 30|b5d6 b6d7 d6c8 f8c8|838|endgame
0tlbc|2r3k1/3q3p/p4Qp1/1p1b4/8/P1B4P/1PP3P1/4R2K w - - 7 35|e1e7 d7h3 h1g1 h3g2|1284|endgame,mate,mateIn2,pin
1lGGC|8/p4k2/1p2Np2/4nP1p/1Pr5/P3R1KP/8/8 w - - 1 37|e6f4 h5h4 g3h4 c4f4|1134|attraction,deflection,endgame
6XK35|4r3/2pr1k1p/p1p3p1/1p3P1b/4PB2/P2P4/1PP1NK2/7R b - - 1 32|h5e2 h1h7 f7g8 h7d7|1141|endgame,skewer
007eS|6k1/p4p2/1p5p/4r3/P3B3/1P3P2/2PK2PP/8 w - - 0 29|d2e3 f7f5 g2g4 f5e4|1197|endgame
3x6Oa|3r4/k2n1p2/p1Q5/1Pq5/2p5/8/BPP5/1KR5 b - - 0 38|c5b5 c6c7 b5b7 c7d8|978|endgame,fork
9wv10|8/3R3p/1p3pk1/2b5/2r2P2/2P2KPn/PP5P/4R3 w - - 7 31|e1e4 h3g1 f3g2 c4e4|1164|deflection,endgame
2f6N7|r1q2rk1/b4pp1/p5np/1p1NN3/1Qp3b1/6B1/PP4PP/2RR3K b - - 3 23|g6e5 d5e7 g8h7 e7c8 a8c8 g3e5|1186|fork
0TXWE|r2r2k1/1p3ppp/p7/q2B4/Pn6/3R1P2/1P1Q1P1P/4R1K1 b - - 2 19|a5c5 d5f7 g8f7 d3d8 a8d8 d2d8|1195|discoveredAttack,kingsideAttack
8jxtX|8/6kp/1pbq1pp1/1P6/2P4Q/7P/1B3PP1/4rBK1 w - - 1 41|b5c6 e1f1 g1f1 d6d1|1161|attraction,endgame,mate,mateIn2,sacrifice
363E4|2qr2k1/R5pp/p7/2p5/2Pp4/PP3QP1/5RKP/4r3 b - - 3 33|d4d3 f3f7 g8h8 f7g7|1132|endgame,mate,mateIn2
8iRPt|1QR5/5ppk/4pq2/8/4P3/8/3r1rPP/6RK b - - 4 41|f2g2 c8h8 h7g6 g1g2 d2g2 h1g2|1157|endgame,intermezzo
9XGKf|4r1k1/pp3pp1/6rp/2p1q3/2PpP3/1P1Q2PP/P3RP1K/4R3 b - - 2 29|e8e6 f2f4 e5c7 f4f5|1154|endgame
0TH5R|r2q3k/2p3bp/p3Q1p1/3pP3/8/Pn1B2P1/2R2P2/4R1K1 w - - 2 27|d3a6 b3d4 e6f7 d4c2|1156|fork
6xHbX|2kr3r/2p3p1/1p2p3/pP2q3/4N1p1/2KP4/P1P2P2/R2Q2R1 w - - 6 26|c3b3 e5b5 b3c3 b5b4|1228|mate,mateIn2
3wEBk|6k1/5r1p/p4PpQ/6N1/8/P2p3P/5PK1/3q4 b - - 2 34|f7f6 h6h7 g8f8 h7h8 f8e7 h8g7|1293|endgame,fork
6yTCl|r4rk1/pp1qb1pp/3ppn2/2p5/2NnPN2/3P3P/PPP3P1/R1B1QRK1 w - - 3 13|c2c3 d4c2 e1e2 c2a1|1267|fork
2eflJ|2r3k1/1p3p1p/pq1p2p1/5P2/2P3P1/1P1Qb3/P3p2P/2R1R2K w - - 0 31|c1c2 b6c6 d3d5 c6d5 c4d5 c8c2|952|endgame
3whJl|5rk1/pp4p1/3R3p/3p4/3N4/2Pn4/PP4KP/8 w - - 0 30|d6d5 d3f4 g2g3 f4d5|1183|endgame,fork
8Ew8W|2r4k/1b2bQ1p/p3p3/3p2P1/1p1q3P/3P2N1/PP6/1K3R2 w - - 1 25|f7e7 d4d3 b1a1 d3f1 g3f1 c8c1|1130|backRankMate,endgame,fork,mate,mateIn3,sacrifice
6Zluj|1r1q1rk1/pb3ppp/1ppb1n2/3p3N/3P4/1P1BP2Q/PB3PPP/R3K2R b KQ - 5 16|b7c8 h5f6 g7f6 h3h7|1173|discoveredAttack,kingsideAttack,mate,mateIn2
8gry4|3r4/2q3kp/Q2p2p1/1p2RbP1/8/5r1P/5P2/3R2K1 b - - 0 34|d6e5 a6f6 g7g8 d1d8 c7d8 f6d8|1132|endgame
01w3s|r4r1k/ppp1q1pp/6N1/5Q2/2B5/2P5/P1P2PPP/2KR4 b - - 2 21|h7g6 f5h3 e7h4 h3h4|1171|endgame,mate,mateIn2
8gfss|r5k1/pp4pp/3p4/2pPP3/4r2q/P4Q1P/1P4P1/3R1RK1 b - - 2 27|e4e5 f3f7 g8h8 f7f8 a8f8 f1f8|1114|backRankMate,endgame,mate,mateIn3,sacrifice
0sQyy|1r3rk1/5p2/2B1p1Rp/p1Pn4/P2P4/K6P/1p3q2/1Q4R1 b - - 0 29|f7g6 b1g6 g8h8 g6h6|1136|mate,mateIn2
1mvwW|4k2r/2r1p1b1/p2pB1p1/q6p/4P2P/1PNR2Q1/PK4P1/8 b k - 4 26|g7f6 g3g6 e8d8 d3d6 e7d6 g6f6 c7e7 f6h8|1149|deflection,fork
5GLil|4r1k1/3R1pp1/5bp1/1p1p4/3q2P1/1Q4BP/PP3P2/6K1 w - - 0 29|d7d5 e8e1 g1g2 d4e4 b3f3 e1g1 g2g1 e4f3|1130|deflection,endgame
4o0rP|r3kb1r/ppp2ppp/8/4p1NQ/q7/1BP5/P2P1PPP/n1BK3R b kq - 4 13|a1b3 h5f7 e8d8 g5e6 d8c8 f7c7|1129|attackingF2F7,mate,mateIn3
4o4X4|k1rr4/p5p1/2R5/5pp1/Q7/1P2q1P1/P5PP/2R3K1 w - - 0 30|g1h1 e3c1 c6c1 c8c1|1294|backRankMate,endgame,mate,mateIn2,xRayAttack
7oJNk|8/3P1N2/1b6/pp4p1/4K1P1/1k3P2/8/8 w - - 0 54|d7d8q b6d8 f7d8 a5a4 f3f4 a4a3|1181|endgame,quietMove
3vTCI|8/1k6/pp3P1p/2pb2p1/4n1P1/1PB4P/P5K1/4R3 w - - 0 41|e1d1 e4c3 d1d5 c3d5 f6f7 d5f4|1270|discoveredAttack,discoveredCheck,endgame,hangingPiece
4oi7w|r2q1bnr/pppbk1pp/3p1p2/1B2P2Q/3p4/8/PPPB1PPP/RN3RK1 b - - 0 9|d6e5 d2b4 c7c5 b4c5 e7e6 b5c4|1286|mate,mateIn3
7PlpR|r3b1n1/pk1q4/1p3p2/3p1P2/RQ1P2P1/1N6/8/6K1 b - - 0 38|d7a4 b3c5 b7c7 c5a4 e8a4 b4a4|1283|endgame,pin
3vPsa|r1bqr1k1/pp2b3/2npp1PQ/2p2p2/2B1P3/3P4/PPP2PP1/RN2K2R b KQ - 0 14|e7f6 h6h7 g8f8 h7f7|1196|kingsideAttack,mate,mateIn2
1lo5B|2r1k3/pp2qp1Q/4p1pB/8/3b4/2r4R/P4PPP/3R2K1 b - - 4 26|c3h3 h7g8 e8d7 d1d4|1293|
2db7v|1r1qk1n1/1Q5N/p2pR1p1/5b2/P7/2PB4/2P3PP/6K1 b - - 0 24|f5e6 d3g6 e6f7 b7f7|1184|attackingF2F7,mate,mateIn2
2ey4R|8/2Q1B3/p4p1k/1pP2q2/1P1p1n1p/P2Pp2P/4P1RK/8 w - - 6 38|g2g8 f5h3 h2g1 f4e2|1153|endgame,mate,mateIn2
67SpB|2r4b/1b3k1p/p1qP1NpB/4pn2/2p4Q/2P2P1P/P4P2/1R1R2K1 w - - 1 30|b1b7 c6b7 h4e4 b7e4 f6e4 f5h6|1273|hangingPiece
7rbFB|4rr1k/pp4Rp/2p1qp2/8/3Q4/4p1RP/PPP3P1/7K b - - 1 29|e3e2 g7h7 h8h7 d4h4|1282|attraction,endgame,mate,mateIn2,sacrifice
03vYY|4r2k/R3N2p/6p1/1p6/1Bbb1P2/5P1P/3K2P1/8 b - - 1 37|d4a7 b4c3 a7d4 c3d4|1129|endgame,mate,mateIn2
3xj21|r4rk1/p5p1/1p1bR3/1P1p1QBp/8/7P/1q3PP1/4R1K1 w - - 2 25|f5d5 b2f2 g1h1 f2f1 e1f1 f8f1|1292|mate,mateIn3,pillsburysMate,sacrifice
7p8Qs|2rq2k1/1p5p/prb1p1p1/2RpPp2/1P1Q1P2/P3PB2/6PP/5RK1 b - - 4 25|c6b5 c5c8 d8c8 d4b6 b5f1 g1f1|1204|discoveredAttack,pin
2EBgp|3r3r/pp1Pbkp1/2q2p2/3R3p/8/4BQ2/PP3PPP/3R2K1 w - - 3 23|d5h5 c6f3 g2f3 h8h5|1164|capturingDefender,intermezzo
0tuSt|3rr1k1/p1p3pp/5p2/2p5/3q4/3B1QP1/P1P3KP/3R4 b - - 1 25|d4d5 d3h7 g8h7 d1d5 d8d5 f3d5|1264|discoveredAttack,endgame
66y8E|r3kb1r/pppnpppp/3q1n2/3P3b/2B5/2NP1P2/PPP3PP/R1BQK1NR w KQkq - 1 7|c1g5 d6e5 d1e2 e5g5|1158|fork
8FFU8|6k1/pppq2b1/3pr1Bp/4r2P/2P1Np2/5P2/PP4Q1/3R1RK1 w - - 3 26|g2h3 e6g6 h5g6 d7h3|1253|discoveredAttack
0vVZ0|r1b2rk1/pppp1ppp/7q/8/2BpP1Q1/3P4/PPP2PPP/R4RK1 w - - 0 12|f1e1 d7d5 g4g3 d5c4|1266|
7rWGo|8/4r3/4P3/4k3/1Pp5/2K4B/8/8 b - - 1 54|e7e6 h3e6 e5e6 c3c4|1144|endgame
02IiD|r4bkr/5N1p/p1q3p1/3np3/4R3/Q1P5/1P4PP/2B2R1K b - - 0 29|f8a3 f7h6 g8g7 f1f7|1180|mate,mateIn2
9wy3L|6k1/p4p1p/3Q1pb1/2pP4/P7/5P1q/5P2/4R1K1 b - - 0 28|h3f3 e1e8 g8g7 d6f8|1035|endgame,mate,mateIn2
2DcoR|2b5/p4k1p/4pQ2/2q3P1/4r3/4R3/PPP3P1/6K1 b - - 3 37|f7e8 f6h8 c5f8 h8f8 e8f8 e3e4|1160|endgame,exposedKing
4LjGQ|5r1k/1p2Np1p/pq3npQ/3p4/4pP2/1P2r1P1/P1P3BP/5R1K b - - 1 29|b6d6 h6f8 f6g8 f8g8|1209|hangingPiece,kingsideAttack,mate,mateIn2
02z4P|rn3rk1/pb2q1b1/2p1pnQ1/1p4BP/3PN3/4P3/PP3PP1/R3K2R b KQ - 0 18|e7f7 e4f6 f7f6 g5f6|1003|kingsideAttack
688jp|2Q5/p5p1/1p4b1/2p2Rk1/5pPp/P4q1P/8/6K1 b - - 1 49|g6f5 c8f5 g5h6 f5h5|977|endgame,mate,mateIn2
5denm|8/5pk1/6p1/2b4p/1p2PQ2/1B4PP/P7/q6K w - - 3 40|h1g2 a1g1 g2f3 g1f2|990|endgame,mate,mateIn2
3VW6z|8/4k1p1/7p/5R2/6n1/5NPP/1r5K/8 w - - 9 41|h2g1 b2b1 g1g2 g4e3 g2f2 e3f5|1183|endgame,exposedKing,fork
1LZXS|4rrk1/pp3ppp/8/2b2b2/5Bn1/2P2B2/P2NRPPP/R5K1 w - - 2 18|a1e1 c5f2 e2f2 e8e1|1208|deflection,fork
5doUB|5r2/1pp2p1k/3p1P2/3PpQp1/R3P1P1/2q5/4K1P1/7r b - - 8 37|h7g8 f5g5 g8h7 g5g7|925|endgame,mate,mateIn2
2EvET|r4r2/2pq1pk1/p2b1pbp/3Q4/1P1P4/P4NNP/5PP1/2R1R1K1 w - - 1 24|g3e4 d6h2 g1h2 d7d5|1162|discoveredAttack
8IVn3|1rb1rbk1/R1p5/7p/1pq3p1/3NPp2/1NP4P/1P3QP1/R5K1 b - - 3 27|c5e5 d4c6 e5e4 c6b8|1237|fork
2fYlD|6kn/b3qpp1/7p/5P2/Q7/PB6/1P1p2PP/R6K w - - 0 33|a1d1 e7e1 d1e1 d2e1q|900|advancedPawn,backRankMate,endgame,mate,mateIn2,promotion
8FWQH|rn3r2/5pkp/pp2p1p1/2p2nq1/2P5/NP1NP1P1/P4PKP/R2Q1R2 w - - 0 18|d1f3 f5h4 g2h1 h4f3|1221|pin
2d7xy|8/p5kp/3q2p1/2R5/N7/1PPp3P/3P1PP1/3B1K2 w - - 3 46|c5c4 d6h2 f2f3 h2h1 f1f2 h1d1|996|endgame,skewer
64y6m|8/8/4R3/pkb5/8/PP5r/K1P5/8 b - - 0 45|h3h2 a3a4 b5b4 e6e4 c5d4 e4d4 b4c5 d4c4|1190|endgame
7SThW|1k6/1p3p2/p1PKr3/5B2/PQ1PPP2/8/q7/8 w - - 5 44|f5e6 a2e6 d6c5 e6c6|1142|endgame,mate,mateIn2,swallowstailMate
7qIq1|3r4/p1p3pp/k1n2p2/4pP2/2P1P3/PNP1B3/2K3PP/8 b - - 4 29|c6a5 b3c5 a6b6 c5e6|1113|discoveredAttack,discoveredCheck,endgame
6xpgB|rnbk4/pp2bQp1/4p3/3qN3/2pp4/2P5/P4PPP/R1B1K2R w KQ - 1 15|e5f3 d5e4 c1e3 d4e3|1249|
96Lsr|r6r/1bq1k1p1/pp2pn1p/2p2Q2/2P5/3P2PB/PP3P1P/R3R1K1 b - - 0 21|c7c6 e1e6 e7f8 e6c6|1181|fork
7oyDS|8/R7/8/4n3/P4k2/7P/1r4PK/8 w - - 1 44|a4a5 e5f3 h2h1 b2b1|980|endgame,mate,mateIn2,pin
96mbu|7r/pp1n2k1/2p1Q1p1/4p1p1/3qP1B1/2NP4/PPP1KP2/8 b - - 1 25|d7f6 e6e7 g7h6 e7f6|1158|deflection,endgame
7r2VV|r3r1k1/5p1p/3p2p1/3N2q1/1p1QP3/pP3P1P/P5P1/4R1K1 b - - 0 31|a8c8 d5f6 g8h8 f6e8|978|discoveredAttack,discoveredCheck,endgame,fork
3Xbc3|1r4k1/2p2ppp/8/p2p1PP1/3Q3P/q1P5/P1K5/4R2R w - - 3 28|e1b1 a3a2 c2d3 b8b1 h1b1 a2b1|1266|deflection,endgame
3YQQi|r5k1/3Q1ppp/p1R3r1/1p1p1nq1/3P1PP1/7P/PP5K/5R2 b - - 0 30|g5h4 c6c8 a8c8 d7c8 h4d8 c8d8|1131|backRankMate,fork,mate,mateIn3
7QalX|6k1/5p1p/4p1p1/8/2pP4/2P1nP1P/1RP3P1/r3B1K1 w - - 4 37|g1f2 e3d1 f2e2 d1b2|1103|endgame,fork
0QjUD|rn1q3r/pppnb1pp/4k3/8/5B2/5QP1/PPP3KP/RN5R b - - 1 14|e6f7 f4c7 d7f6 c7d8|1269|discoveredAttack,discoveredCheck
964V2|r4k2/1p2bpp1/pqn2N2/4p2r/Q7/Pb2PNB1/1P3PBP/R4RK1 b - - 0 20|b3a4 f6d7 f8g8 d7b6|984|fork
1KcTK|r2qkb1r/pp1npppp/2p5/6B1/3P4/3bP3/PPPQ2PP/R3K1NR w KQkq - 0 10|d2d3 d8a5 d3c3 a5g5|1194|fork
652yF|4r1k1/pp4p1/2p2pQR/3p4/2n5/4r3/PPP4P/1K5R w - - 2 26|b2b3 e3e1 h1e1 e8e1|816|endgame,mate,mateIn2,queensideAttack
9wo1X|r1b1k2r/pp1p1ppp/4pn2/qB6/1b1QP3/2N1B3/PPP2PPP/R3K2R w KQkq - 3 9|e3d2 b4c3 d2c3 a5b5|1180|capturingDefender
96h2T|r4rk1/2p1q1pp/p1Nb1n2/3p4/6b1/2N1PQ2/PPPB1PPP/R3R1K1 b - - 0 14|g4f3 c6e7 d6e7 g2f3|1151|intermezzo
67mVo|5r1k/ppp5/8/3pRpBb/q4P2/2P4P/1P3QK1/8 w - - 0 30|e5d5 a4e4 g2g3 e4d5 f2d4 d5d4|1159|endgame,fork
5ha2f|R4nk1/5ppp/3p4/3Np1P1/4q2P/5Q2/3r1PK1/2r5 b - - 1 31|e4h4 d5e7 g8h8 a8f8|1035|backRankMate,deflection,mate,mateIn2
0uGWu|7q/6k1/5p2/p4Q2/1pp3nr/2P3N1/PP3PP1/1R3RK1 w - - 3 36|b1d1 h4h1 g3h1 h8h2|1135|clearance,mate,mateIn2,sacrifice
0uW7P|r3k1r1/1pp2p2/p1np4/3B3p/3NPp1q/2PP1R1b/P1P4K/R2Q4 w q - 4 20|f3h3 h4f2 h2h1 f2g2|1111|mate,mateIn2
6X3z0|6k1/5p1p/5p2/1Q2r3/2P5/3q3P/5PP1/1R4K1 w - - 2 27|b5b3 e5e1 b1e1 d3b3|1223|deflection,endgame
96zCY|6k1/6p1/2bq1p1p/2p5/1pPP4/2n1QN1P/2B2PP1/6K1 b - - 0 33|c6f3 e3e8 d6f8 c2h7 g8h7 e8f8|1189|deflection,endgame
1mzDh|1Rb3k1/r1q3b1/1Q1p1npp/2pPp3/4Pp2/P2N1P2/4BNPP/6K1 b - - 7 25|f6d7 b8c8 c7c8 b6a7|989|deflection
4MfYo|8/kp5p/5R2/2p1q3/2p5/2Nr2P1/1P2R1KP/8 b - - 9 41|d3e3 c3b5 a7a8 f6f8|1118|endgame
35aCj|r1b1kbnr/pp1p1ppp/5q2/3Pp3/3nP3/5N2/PP3PPP/RNBQKB1R w KQkq - 3 7|c1g5 d4f3 d1f3 f6g5|1296|
0S7yy|8/8/1R1R3p/1p4pk/6n1/P5K1/1r6/8 w - - 2 50|d6d5 b2b3 g3g2 g4e3 g2f2 e3d5|1296|endgame,exposedKing,fork
2feeJ|r1b2rk1/p5pp/1p6/7Q/4p3/2PpP1qP/PP3N2/R4R1K b - - 1 24|f8f2 h5e8 f2f8 f1f8|968|kingsideAttack,mate,mateIn2
7Pexj|4r1nr/Qp1q1kp1/p1pPp3/3p4/1P5p/5N2/P4P2/R3K2R b KQ - 1 28|g8f6 f3e5 f7g8 e5d7|1179|fork
1omiL|5r1k/p4ppp/3p4/3q4/7Q/P7/1PPNr1RP/R1B4K w - - 3 24|h4g4 e2e1 d2f1 e1f1|1162|mate,mateIn2
7R4A2|2r2r1k/5pp1/p1NR4/2Q5/8/1K2P2P/5q2/4R3 b - - 0 30|f2e1 c5h5 h8g8 c6e7|978|endgame,mate,mateIn2
4OQ3Y|1k1r4/ppp5/1b3q2/3pn2n/1P6/2P3PB/P2Q1P1P/RNB2RK1 w - - 1 18|a2a4 e5f3 g1h1 f3d2|968|fork
66O4x|8/3k4/1b1Pp2p/1P2Bp2/5Pp1/1R4P1/2r3KP/8 w - - 5 35|g2h1 c2c1 h1g2 c1g1|961|endgame,mate,mateIn2,operaMate
9WbiH|3r1r2/ppqn1pbk/2p2npp/4p3/1PP1P3/P1N3Pb/1BQ1NP1P/R3R1KB w - - 1 17|f2f3 c7b6 c4c5 d7c5 b4c5 b6c5|1113|
3x8Wf|3r2k1/p1q2p2/p1p1bb2/2Q1p2r/2N1P3/1PP3Pp/P4P1P/R3R1KB w - - 7 26|c4a5 f6e7 c5e3 c7a5|1289|
5FXYd|3r2k1/2R3p1/p6p/1p3Q2/8/1q2P2P/5PPK/8 b - - 1 30|b3b4 f5f7 g8h8 f7g7|958|endgame,mate,mateIn2
3wUT9|8/6B1/6k1/4R1pp/r7/5K2/8/8 w - - 2 47|g7f8 a4f4 f3g2 f4f8|1194|endgame,fork
1MvIH|r1n2b1k/1p5r/p1p1pQR1/4p2q/8/2N5/PPP1R3/3K4 b - - 3 28|f8g7 f6d8 g7f8 d8f8|1151|mate,mateIn2
0TTXB|5rk1/6bp/p2R1np1/BpN5/1P4b1/P4BP1/5K1P/8 w - - 3 33|f2g2 g4f3 g2f3 f6e8 f3e4 e8d6|1279|discoveredAttack,discoveredCheck
2DxuC|r3r1k1/pp3p1p/2p3p1/2n1b3/2P1PBb1/2N3P1/PP1R2BP/R5K1 b - - 3 18|a8d8 d2d8 e8d8 f4e5|1189|
1N07y|1k6/1p6/p3ppp1/PP1n3p/5P2/2r3PK/1Q5P/8 w - - 1 41|b5a6 d5f4 h3h4 g6g5|1214|endgame,mate,mateIn2,pin
7qNH5|2r4k/5pp1/7p/p5nR/4P3/1P1P3P/1PPKN1r1/2R5 w - - 2 32|c1g1 g5f3 d2e3 f3g1|995|endgame,fork
8G3wy|1r3rk1/3R2p1/6Rp/p1q2n2/6Q1/7P/5PP1/6K1 b - - 6 31|b8e8 g6g7 f5g7 g4g7|1242|mate,mateIn2
2fo0L|4r1k1/p4ppp/b4n2/3p4/8/4B3/PqP2PPP/R2QR1K1 w - - 0 20|e3d4 e8e1 d1e1 b2d4|1116|kingsideAttack
99dT5|8/2q3k1/6p1/2P1P3/7p/2Q3nP/6B1/6K1 w - - 1 66|c5c6 g3e2 g1f2 e2c3|970|endgame,fork
4MXuF|4r1k1/8/p1b2p1p/2P2p2/3Q4/Pq3P2/1B4PP/R5K1 w - - 0 33|d4f6 b3e3 g1h1 e3e1 a1e1 e8e1|1169|backRankMate,endgame,mate,mateIn3,sacrifice
5DbYv|rk1q3r/pp4pp/4Qn2/2pp4/3b4/3P4/PPP3PP/RNB1R2K b - - 0 15|h8e8 c1f4 d4e5 f4e5|1225|
9Yo9O|1rb2rk1/p1pp1ppp/1p2q3/nP2bN2/7Q/4P3/P1B2PPP/2R2RK1 b - - 3 23|e6f6 f5e7 g8h8 h4h7|1123|kingsideAttack,mate,mateIn2
8h0x1|8/8/1R2k2p/3pb2p/7B/5K1P/r4PP1/8 b - - 3 46|e6f5 g2g4 h5g4 h3g4|1245|endgame,mate,mateIn2
3WI81|6k1/p4pp1/2nQp3/4P3/3q4/7P/P1pB1PP1/1rR3K1 w - - 0 35|d6c6 b1c1 d2c1 d4d1 g1h2 d1c1|1158|endgame,fork
3xvlL|2R5/r4pkp/4p3/3n2PP/2N3P1/3PP1b1/4K3/8 b - - 0 34|g3h4 h5h6 g7g6 c8g8|1228|endgame,mate,mateIn2
35qby|1r4k1/4Rpp1/7p/8/1PQ5/4p2P/6PK/4q3 b - - 3 33|e1b4 c4f7 g8h8 f7g7|1134|endgame,mate,mateIn2
3Xhwo|r6q/ppp1nkb1/4pp1r/3b2p1/2PP4/1B3NP1/PP1B1P2/R2QR1K1 w - - 1 22|c4d5 h6h1 g1g2 h8h3|1220|kingsideAttack,mate,mateIn2
1KIo1|4r1k1/5pp1/2p5/1p1p3R/p2P2P1/P1P1qP2/1P3K2/3Q4 w - - 1 41|f2g2 e3e2 d1e2 e8e2 g2g3 e2b2|1162|endgame
9XA04|r2qk2r/4ppb1/6p1/p1p3Pp/1p5P/8/PPPQN1R1/2KR2N1 w kq - 0 18|d2e3 g7b2 c1b2 d8d1|1130|deflection,queensideAttack
0tMv4|6k1/5pbp/8/p1RN4/1pp1PP2/4r3/PPK5/8 b - - 1 29|e3e4 c5c8 g7f8 d5f6 g8g7 f6e4|1254|endgame,fork
2DPRQ|r3k2r/4qp2/p1p2p2/1p2p2p/1N2Pnb1/2PBQ3/PP4PP/R4R1K b kq - 3 18|a6a5 b4c6 e7d6 d3b5|1140|capturingDefender
9ymwX|5r1k/2R2Bb1/p2p2Qp/1p6/1P1P4/P5PP/4r3/5NK1 w - - 1 34|f7d5 g7d4 f1e3 d4e3 g1h1 f8f1|1105|exposedKing,mate,mateIn3
2F4Mc|6k1/pbp5/7p/2Q5/8/2Nq2P1/PP4PP/3R1r1K w - - 1 28|d1f1 d3f1 c5g1 b7g2|1120|endgame,mate,mateIn2,pin
2DSiy|r1bqr1k1/pp3p2/2pbpn1Q/6N1/3P4/3B4/PPP2PPP/R3K2R b KQ - 2 15|d6f8 d3h7 f6h7 h6h7|1116|kingsideAttack,mate,mateIn2
5DIFF|r5k1/5p1p/p2p2p1/2pbbq2/7P/4BP2/P5P1/1R1Q1RK1 w - - 2 24|d1d5 e5h2 g1h2 f5d5|978|discoveredAttack
2Dvmx|2rr2k1/pp3p1p/4p1p1/2p1P3/3P1Q2/5PRq/PP3P1P/1K4R1 b - - 1 21|h3h2 g3g6 f7g6 f4h2|1145|discoveredAttack,endgame
0veaA|8/5pk1/3b4/1Q1Q2pn/3Pp1n1/4P1P1/1B3qK1/5NN1 w - - 0 44|g2h1 h5g3 f1g3 f2h2|1260|mate,mateIn2,sacrifice
8jr0m|6k1/p2Q2pp/4prr1/2p4q/2P5/P3P3/1P3PRP/5RK1 w - - 13 32|g2g6 f6g6 g1h1 h5f3|1274|endgame,mate,mateIn2
1LVip|2kr2q1/ppp1R3/4p3/4PpQ1/4pP2/2P1P3/PP6/2K5 w - - 3 37|g5f6 g8g1 c1c2 g1d1|1047|endgame,mate,mateIn2
8I3zn|2rq1rk1/p2n1pp1/4pn1p/1p6/2BP3B/P4P2/1P1Q1P1P/2R1K2R w K - 0 17|c4b5 c8c1 d2c1 d8a5 c1d2 a5b5|1179|fork
67Kp5|4r1k1/pp3p2/7p/4P1p1/5P2/1P1p2P1/P1qQ3P/3R3K b - - 0 34|e8d8 d2c2 d3c2 d1d8 g8g7 d8c8|1147|discoveredAttack,endgame
2EWD0|r7/1b2p3/4PbQ1/ppp5/2pP2P1/2P3k1/PP2KR2/R6q b - - 3 38|h1e4 g6e4 b7e4 a1g1|1265|
02cdm|r2qk1nr/p2b1ppp/2pbp3/2ppN3/5P2/1P2P2P/PBPP2P1/RN1QK2R b KQkq - 2 9|f7f6 d1h5 g7g6 e5g6 h7g6 h5h8|1217|pin,trappedPiece
9vGGP|8/p5kp/1p6/5ppP/P1Pb1p2/1P1Q1B2/6PK/q7 w - - 8 38|d3f5 a1g1 h2h3 g1h1 h3g4 h1h4|1124|endgame,mate,mateIn3
4NVSS|1k3r2/ppp2P2/4Q3/q7/PbP4p/1P1P4/2K1N1r1/3R4 b - - 0 39|b4a3 e6e8 f8e8 f7e8q|985|advancedPawn,backRankMate,mate,mateIn2,promotion
97hU7|r1b1Q3/ppp5/2kp3p/8/5Pq1/2P5/P5PP/4R1K1 b - - 4 24|c6b6 e1b1 b6a5 e8b5|1153|endgame,mate,mateIn2
2f9ji|r2qk2r/4nppp/p3p3/3p4/1bP5/1B3PNb/PP1BQP1P/R3K2R b KQkq - 2 17|d5c4 b3a4 e8f8 d2b4|1211|
38Mlm|r4rk1/p1p2ppp/1pp5/8/6bq/3PBB2/PPPQK1PP/1R3R2 w - - 2 16|d2b4 g4f3 f1f3 h4b4|967|discoveredAttack
2d9CZ|3Rr1k1/pb3rpp/1p6/1qp3Q1/8/P1B3P1/1P3P1P/3R2K1 b - - 3 28|b5c6 d8e8 c6e8 d1d8|1271|clearance,kingsideAttack,pin
3Y2nG|1k5r/pp6/2p3r1/4p3/5bQ1/P1NP3P/1PP2qP1/1R5K w - - 0 29|g4g6 h8h3 g2h3 f2h2|977|endgame,mate,mateIn2,sacrifice
2Di6N|4rr1k/ppp2ppp/5q2/8/8/3B1Q1P/P4PP1/R3R1K1 w - - 0 21|e1e8 f6a1 g1h2 f8e8|1171|endgame,hangingPiece,intermezzo
5EDgD|1q3r2/p3kp1Q/2p1p1rp/2bpPP2/8/N1P5/PP5P/1R3R1K b - - 0 21|f8h8 f5f6 e7e8 h7h8|1118|interference
9vFZs|8/6k1/3q2p1/1p2R2p/1Pp5/2Qp3P/rP3PP1/6K1 b - - 2 43|a2a1 e5e1 g7f7 e1a1|1274|discoveredAttack,discoveredCheck,endgame
5fpEm|r7/p2r1pkp/1p2p1p1/8/4P3/1P1n2P1/P3NPKP/R2R4 w - - 3 21|e2c1 d3f4 g3f4 d7d1|1006|discoveredAttack,endgame
5G3Hs|4k3/6Qp/p2q2b1/1p6/2n4P/2N2B2/P5P1/7K b - - 0 32|d6e5 f3c6 e8d8 g7d7|1167|endgame,mate,mateIn2
0s5km|1r2k2r/3q1ppp/B3p3/4P3/Q2Pn3/8/1P2NPPP/4K2R w Kk - 5 21|b2b3 d7a4 b3a4 b8b1|1122|
4LbT0|1r6/5ppk/p2q3p/8/Q1PpP3/3P4/5PP1/R5K1 w - - 6 33|a4a6 b8b1 a1b1 d6a6|1168|deflection,endgame
0SHnK|8/4k1p1/1q1p3p/R2Pp2P/1P2P3/2p1P1p1/2K5/5Q2 w - - 2 59|f1b5 b6b5 a5b5 g3g2|1297|advancedPawn,endgame
9YM0n|r4r1k/pp5p/2pn2q1/2n3R1/2P3Q1/2N2N2/PP3PPP/6K1 b - - 2 24|g6c2 g4d4 f8f6 d4f6|1193|fork,mate,mateIn2
3VpQ9|1k1r4/1pp2prp/p2b1n2/5B1n/PP3P2/2P4P/3Q3K/R4R2 w - - 1 25|a1e1 d6f4 d2f4 h5f4 f1f4 d8d2|1127|fork
2DJWB|q5k1/1b1Q1p1p/p3Nbp1/2p5/2n5/3R1P2/PP4PP/6K1 b - - 0 28|f7e6 d7e6 g8f8 e6f6|1174|endgame,fork
7QRCw|2kr3r/2p3b1/p2P1pp1/1pB1n2p/3Q2qP/1B6/PP3PP1/2R1R1K1 w - - 1 22|f2f4 e5f3 g1f1 f3d4|1115|pin
8hjB5|5rk1/p2rRp1p/2N3p1/2p5/2P2B2/1Pn5/P5PP/6K1 b - - 0 30|d7e7 c6e7 g8g7 f4e5 f7f6 e5c3|1118|endgame,fork
65Yca|8/5k2/6p1/6P1/1p1nBPK1/1PbN4/8/8 b - - 11 54|d4b3 e4d5 f7g7 d5b3|1230|endgame,fork
6zNqQ|2kr1b1r/ppp2P2/8/3p1qB1/4P3/1PP2bPp/1P3P2/R2QR1K1 w - - 0 23|e4f5 h3h2 g1f1 h2h1q|1253|advancedPawn,deflection,kingsideAttack,mate,mateIn2,promotion
1KpcI|r1b2rk1/3p1ppp/p1p5/6q1/2B1PR2/2P5/P1P3PP/R2Q2K1 w - - 1 14|d1f3 g5c5 f3f2 c5c4|1123|fork
1nVNi|8/1p2k3/p2pp3/3NnP2/P4B1r/2P5/1P2B3/2K5 b - - 2 32|e6d5 f4g5 e7f8 g5h4|808|endgame,fork
9WnZG|3r1rk1/pp2qpp1/1bn1b2p/8/3pNN2/4P3/PPQ2PPP/1BR2RK1 b - - 3 17|c6b4 e4f6 g7f6 c2h7|1247|clearance,kingsideAttack,mate,mateIn2,sacrifice
3XqEK|2k3r1/ppq2p1p/4p3/PP1p3Q/3Pp3/2P1B1r1/5P2/R4RK1 w - - 0 21|f2g3 c7g3 g1h1 g3g2|1205|endgame,fork,mate,mateIn2
1Lg5G|4kB2/6pp/p1P5/1P1pPq2/4n3/2P1P3/R1Q2bPP/1N4K1 w - - 1 25|g1h1 e4g3 h2g3 f5h5|1215|kingsideAttack,mate,mateIn2,sacrifice
1lwtU|4rrk1/pbp2ppp/2p5/5n2/8/5Bb1/PPPB1PK1/RN2R3 w - - 0 16|f2g3 e8e1 d2e1 f5e3 g2f2 e3c2|1295|
66T0R|3r3k/1p4pp/1pp3p1/4n3/4PRP1/1BP4q/PP1BQ3/2K5 w - - 0 28|e2f2 e5d3 c1c2 d3f2|1184|fork
2cyt5|r4rk1/2pb3p/3p1b2/p1pPpN2/2P1Ppq1/1PNQ2P1/P4PK1/R4R2 b - - 1 24|h7h5 f5h6 g8g7 h6g4|858|fork
5fQfj|2r2rk1/pb3p1p/1p1ppqp1/8/2P1P3/1PN3PP/PQ3PB1/4R1K1 b - - 0 25|a7a6 e4e5 d6e5 g2b7|1228|discoveredAttack
6zELy|r1qr2k1/p1p2p1p/1p2bQ2/7P/8/PnP5/1P2PPP1/3RKBNR w K - 1 19|h5h6 d8d1 e1d1 c8d7 f6d4 b3d4|1186|attraction
3Xj4F|2r4k/p3q1bp/1p2p3/1Qnb1ppP/8/2P1P3/1PBN1PP1/2KR2R1 w - - 2 28|b5b4 c5d3 c2d3 e7b4|1266|discoveredAttack,pin,queensideAttack
5g0E5|4r1k1/1B3p1p/5B2/pP6/P6N/6Pb/4r2P/2R4K w - - 1 26|h4g2 h3g2 b7g2 e2e1 g2f1 e1c1|1264|pin
3vYg4|4r3/5p2/5pb1/p2Pk2P/2P4P/8/P2K4/5R2 b - - 0 30|g6h5 f1e1 e5d4 e1e8|1124|endgame,skewer
6ynkB|2r2k2/2P2ppp/p2P4/1p6/1P4b1/P5P1/7P/4R1K1 b - - 2 41|g4e6 e1e6 f7e6 d6d7 c8c7 d7d8q|1198|advancedPawn,endgame,promotion,sacrifice
4nrEJ|6k1/6p1/3p2P1/3Qp2p/4P3/KN1b4/7P/5q2 b - - 6 39|g8h8 d5a8 f1f8 a8f8|1054|endgame,mate,mateIn2
5g3UK|6k1/p2PR2p/1p4p1/3q4/5BP1/8/PbP4K/8 b - - 0 30|b2a3 e7e8 g8f7 d7d8q d5d8 e8d8|1047|advancedPawn,endgame,promotion
3W8WX|2b5/2N3k1/pp5p/6p1/P5P1/2PQ1nqP/1P2R3/3R3K w - - 2 45|e2g2 g3h3 g2h2 h3h2|1199|mate,mateIn2
01m2g|8/5q1k/7p/p2pP1P1/2p1bp2/2P1Q1RP/P5PK/8 w - - 0 44|g5g6 e4g6 e3f2 f4g3|1297|endgame
5h6Rf|5rk1/p3q1pn/1p2pr2/3p3p/1P1B1n2/2PP2Q1/B4PPP/R4RK1 w - - 2 23|d4f6 f4e2 g1h1 e2g3|1129|fork
2ezS6|2R3r1/3R1pkr/p3N3/1p6/1Pp1K3/5P1p/P1P3n1/8 b - - 3 41|g7h8 c8g8 h8g8 d7d8|1120|attraction,endgame,mate,mateIn2
8j2u9|6k1/6p1/p3p3/4N1R1/2Pr4/3n2P1/P6P/6K1 w - - 1 35|g5g4 d3e5 g4d4 e5f3 g1f2 f3d4|1299|endgame,fork,sacrifice
1ohV9|8/4b2p/3rk1p1/1pR2p2/5P2/1P2B3/4K1PP/8 b - - 10 47|d6d2 e2d2 e7c5 e3c5|1155|endgame
8FMUV|3Q1q2/1br3pk/p3p2p/1p2N3/1P1P1n2/P1n5/5PPP/R4RK1 w - - 0 25|d8f8 c3e2 g1h1 b7g2|1178|kingsideAttack,mate,mateIn2
975nF|r4k1r/1p1q2b1/p2p1pQ1/2pB4/P2nP1pP/6B1/1P3PP1/R2R2K1 b - - 1 24|h8h6 g3d6 d7d6 g6f7|1165|mate,mateIn2,sacrifice
4nwqU|8/pk6/3p4/3N3p/2P1b3/PP2br1P/5P1K/6R1 w - - 0 36|d5e3 f3f2 h2g3 f2f3 g3h4 f3e3|1146|endgame,fork
6Z9bX|4r1k1/5ppp/8/8/Q7/7P/1qr1NPP1/4RK2 b - - 2 23|c2e2 a4e8 e2e8 e1e8|1127|backRankMate,endgame,mate,mateIn2,xRayAttack
5ET5N|r1b1q1k1/p2n1ppp/2p2b2/3p2B1/1p6/1P1P1NQ1/1PP2PPP/R2N2K1 b - - 1 16|d7e5 g5f6 e5f3 g2f3|1258|pin
2dvNb|2k2r2/2q5/5r1p/2bQ4/4p3/P7/2P2PPP/1R1R2K1 b - - 4 33|f6d6 d5a8 c8d7 a8f8|1214|skewer
3x6YK|1r1q1rk1/4bpp1/b1p1pn1p/p1p5/1pP1PP2/PP1P2P1/3NQ1BP/R1B2RK1 w - - 0 16|a3a4 d8d4 g1h1 d4a1|1047|fork
5gpa6|4rk2/RP3pp1/8/8/3p1Pn1/6P1/8/6K1 b - - 0 40|d4d3 a7a8 g4f6 a8e8 f8e8 b7b8q|1253|advancedPawn,attraction,endgame,promotion
8ivKe|3r3r/2pk1pp1/2p5/7p/3QPq2/3B4/PPP3K1/RN6 b - - 1 25|d7c8 d3a6 c8b8 d4b4 b8a7 b4b7|1171|mate,mateIn3,queensideAttack
7SdYK|5n2/r3b1R1/2k1p3/pp1pP3/7p/P1P1KP1P/8/R3N3 w - - 0 32|f3f4 e7c5 e3d2 a7g7|1248|discoveredAttack,endgame
8i8wF|rn1qk2r/4bpp1/p1p1pn1p/3p4/1pPPP3/1PNQ1N2/PB3PPP/R4RK1 w kq - 0 12|c3a4 d5e4 d3e3 e4f3|1296|fork
3Woj9|R7/6bk/3N2pp/4rp2/3n4/P3p1PP/BP6/4K3 b - - 3 34|h6h5 a2g8 h7h6 d6f7|1266|endgame,mate,mateIn2
2EhXs|1k5r/1b1Q4/p2RPN1p/1p3q2/2p3p1/6P1/PP4P1/7K w - - 0 29|d6b6 f5f1 h1h2 f1g2|1168|endgame,fork,mate,mateIn2
2fMbw|1kn4r/p1q4p/Pp3p2/1B2p1p1/8/2PQPP1P/1P5K/R7 w - - 1 26|a1d1 e5e4 h2g2 e4d3|939|discoveredAttack,discoveredCheck,endgame
9WMQE|2r5/1p1rkp2/1n5R/pN1p2p1/P2Nn3/1P2P1P1/2R2PK1/8 b - - 3 33|c8c2 d4f5 e7f8 h6h8|1131|mate,mateIn2
6zY40|r1b1k1n1/2pn2br/1p1p1q1p/pP1P3P/P1P2NP1/2N5/3QBP2/2R1K2R b Kq - 0 22|f6c3 c1c3 g7c3 d2c3|1138|
0UQCT|r6r/pppk1pQp/2bn4/5P2/7q/1N6/PPP3PP/R1BK2R1 b - - 2 14|h4h2 b3c5 d7c8 g7h8|1167|interference
4nAfm|R4rk1/R1N2ppp/1P6/2n5/8/5KP1/1r6/8 b - - 1 32|b2b6 a8f8 g8f8 a7a8 f8e7 c7d5|1242|attraction,endgame
1olbT|5rk1/5pp1/3p4/p2Nq3/1p2P1Q1/1P6/1P3RKP/2r5 b - - 0 31|c1e1 d5f6 e5f6 f2f6|1253|endgame,pin
4nSY5|r1br2k1/ppqn1pp1/4p2p/2b1P3/5B2/P1Q2N1P/BP3PP1/3R1RK1 w - - 8 16|b2b4 c5f2 f1f2 c7c3|846|discoveredAttack
03CGT|r5k1/5p2/7p/4Q3/3P1Ppq/4P2P/5RPK/8 w - - 2 43|f2b2 g4g3 h2g1 a8a1 b2b1 a1b1|1194|endgame,mate,mateIn3
1lsBc|1k6/p1p1b3/1pP5/3pP3/3Pr1q1/2P3Pp/P2N3P/R3Q2K w - - 2 35|d2e4 g4f3 h1g1 f3g2|1206|endgame,mate,mateIn2
00tB9|1k1r3r/1bq1b1p1/p2p4/2nBp1P1/4P3/4BP2/1PPQN3/2KR3R w - - 3 24|d5b7 c5b3 c1b1 b3d2|1142|pin,queensideAttack
0RVKO|4rr1k/pR4Rp/3p4/3q1b2/3p3P/6Q1/P5P1/7K b - - 2 26|e8e3 g7h7 f5h7 g3g7|1296|clearance,mate,mateIn2,sacrifice
979ug|5rk1/b5pp/p3p3/1p4BP/1P2p1K1/2P5/P3Br2/3RR3 w - - 1 28|a2a3 f2g2 g4h3 g2g5|1162|deflection,skewer
4NbVJ|6rk/1p3p1p/p2p4/3PbQ2/PPP5/5RBn/6PK/5Bq1 w - - 2 33|h2h3 g1h1 g3h2 h1h2|1179|mate,mateIn2
9X0fY|2r2rk1/pb4pp/4pp2/1Q1p4/3P1qN1/2R5/PP3PPP/2R3K1 w - - 4 23|b5b7 f4c1 c3c1 c8c1|1098|backRankMate,mate,mateIn2,xRayAttack
7Qdq2|2krr3/2p2pp1/P1p4p/8/8/2nP1Q2/2P2PPP/R1B1qRK1 w - - 1 18|f3c6 c3e2 g1h1 e1f1|926|deflection,kingsideAttack,mate,mateIn2
2CioF|6rk/3b4/pn5q/2ppp3/8/1P3NN1/P1P3PP/R2Q2K1 w - - 0 28|f3e5 h6e3 g1h1 e3e5|1075|fork
0UQkF|r2q1rk1/1b2ppbp/p2p2p1/1p6/3BN3/P6P/1PPQBPP1/3R1RK1 b - - 0 14|b7e4 d4g7 g8g7 d2d4 g7g8 d4e4|965|attraction,fork
1lTwQ|4r3/1p3pkp/1q3bp1/1N6/2P5/5Q1P/5PP1/3R2K1 w - - 2 26|d1d6 e8e1 g1h2 f6e5 g2g3 e5d6|1235|endgame,fork
8Fqy7|2rr2k1/1p3ppp/p3p1q1/3N4/8/P3R1P1/1P3P1P/2RQ2K1 b - - 0 23|c8c1 d5e7 g8f8 e7g6 h7g6 d1c1|1173|endgame,fork
67Kyd|3r3k/6p1/2R5/1pP2P2/5P1p/4PQ1P/6K1/4q3 w - - 4 45|f3f2 d8d2 c6c8 h8h7 f2d2 e1d2|1258|endgame,pin
1Lkgn|4R1k1/1p3p1p/2p3pq/3b4/8/pP4Q1/P1P5/1K6 b - - 0 31|g8g7 g3e5 f7f6 e5e7 d5f7 e7f8|1283|endgame,mate,mateIn3
9YjEe|1r1q3k/3p1Bpp/b4p2/2P5/1pPnPR2/7R/6PP/6K1 b - - 3 32|d4e6 h3h7 h8h7 f4h4|1196|attraction,mate,mateIn2,pillsburysMate,sacrifice
98hSk|rn2r3/pppk1pRp/3p4/1P1NPn1q/2B2B2/5P2/P1P2P1P/Q6K b - - 0 21|f5g7 d5f6 d7c8 f6h5|853|fork
5hjwk|r4r1k/p1q3pp/8/2bQ2p1/N1n5/6P1/PP2PP1P/R4RK1 w - - 1 20|d5c4 c5f2 f1f2 c7c4|1154|discoveredAttack
2dZbq|7k/7p/6p1/p1p1RbP1/2B4P/P7/5KP1/3r4 b - - 3 30|d1d4 e5e8 h8g7 e8g8|1148|endgame,mate,mateIn2,operaMate
4KqrG|r3kb1r/1ppn1ppp/p3p3/4P2q/3pPP2/2N4P/PPP2QP1/R1B2RK1 w kq - 0 14|f2d4 f8c5 d4c5 d7c5|905|pin
7pVqu|1q4k1/5pp1/5n2/1p4p1/1bp5/6P1/2Q2PBP/R5K1 b - - 1 30|b4c5 a1a8 b8a8 g2a8|1183|endgame,pin
7sBaz|8/5ppk/1brpq2p/1p2p3/1P2P2P/2P2PB1/3Q2PK/R7 w - - 8 31|a1a6 b6g1 h2g1 c6a6|984|discoveredAttack,endgame
66aMV|4r2k/2Q3p1/1p3p1p/p7/8/1PB5/P4PPP/2q1NK2 w - - 8 33|c7c6 e8e1 c3e1 c1c6|1116|endgame
98B6X|8/1p6/p2R4/4p1kp/P1N2n2/R4K2/4r3/8 w - - 6 44|d6d7 e5e4 f3g3 h5h4|967|endgame,mate,mateIn2
8GxNP|8/1Q4bk/p1p4p/3p2p1/P7/5r2/7r/2KN4 b - - 4 55|h2a2 b7b1 h7g8 b1a2|1155|endgame,fork
02IJi|3r2k1/p6p/1p1q2p1/3P1p2/8/3Q2PP/P4P2/4R1K1 b - - 1 28|d6d5 e1e8 d8e8 d3d5|1125|deflection,endgame
02ncI|2k4r/pp3p2/2qP2p1/5p2/1P6/PQ4Kn/2p2R1P/R7 w - - 0 29|f2c2 f5f4 g3g4 f7f5|1260|endgame,mate,mateIn2
6Y7mC|4r3/1p4pk/1Pp2p2/p1Pp3q/4bPR1/P1N4P/5QPK/8 b - - 6 32|e4f5 g4h4 h5h4 f2h4|1245|endgame,pin
9xwgj|r4bnr/1pk2pp1/p1n1q2p/8/3Q1B2/8/PPP2PPP/RN2R1K1 b - - 1 14|c7c8 e1e6 c6d4 e6e8 c8d7 e8a8|1042|fork,skewer
66pq7|5r1k/2p3pp/pp1pBqp1/1P2p3/P1P1r3/7Q/6PP/R3R1K1 w - - 0 25|e1e4 f6f2 g1h1 f2f1 a1f1 f8f1|1164|backRankMate,endgame,mate,mateIn3,sacrifice
7p8BE|2r2rk1/p4p2/3pbqpQ/1p5N/4P3/3P2PP/PP6/5RK1 b - - 2 25|f6e5 h5f6 e5f6 f1f6|1186|kingsideAttack
1NZEc|3r1rk1/1p3ppp/p1bPp3/b1q1p1Q1/4N3/3B4/1P3PPP/2R2RK1 b - - 9 22|c5d5 e4f6 g8h8 f6d5|1146|pin
3X4n5|r2qkb1r/p3nppp/2pp1n2/4p1Bb/B3P3/2P2N1P/PP3PP1/RN1QK2R b KQkq - 3 10|f6e4 a4c6 e7c6 g5d8|952|
9wgoR|8/2r2pkr/b5p1/3Pp3/1P2P1q1/5RN1/5QKP/7R w - - 2 47|d5d6 g4h3 g2g1 c7c1|1097|
2EzfH|q4r2/1b2b2k/7p/2p1BppQ/1PBp4/2nP4/5PPP/5RK1 b - - 1 21|b7g2 c4g8 f8g8 h5f7 g8g7 f7g7|1112|fork,mate,mateIn3,sacrifice
3YM7a|r1b2rk1/ppp2p1p/3b2pQ/4q1B1/2P1P3/2NB3P/PP3PPn/R4RK1 w - - 2 15|c3d5 h2f3 g2f3 e5h2|1166|clearance,kingsideAttack,mate,mateIn2,sacrifice
36b2t|r4rk1/1p2bppp/1q6/pBRpp3/P4n2/1N3PB1/1P4PP/3Q1RK1 w - - 10 24|g3f4 e7c5 b3c5 b6c5 g1h1 e5f4|1268|
3xlQp|r1b2r1k/pp5p/4pqp1/4n3/2Bp4/6B1/PP3PPP/R2Q1RK1 w - - 0 19|d1d4 e5f3 g2f3 f6d4|983|discoveredAttack
4LABz|3r4/pp2Qpkp/4b1p1/4n3/2P5/2N5/Pq2B1PP/5R1K b - - 0 21|d8d7 e7f6 g7g8 f6e5|1297|fork
5fUjF|4k3/pR5p/3p4/3Nb1B1/3nP2P/3P2p1/PP3rP1/R5K1 w - - 7 31|a1f1 d4e2 g1h1 f2f1|985|deflection,mate,mateIn2
5ftlo|1r2r1k1/1p3p1p/1N5q/pP1P4/P1NBn2p/3QP1P1/8/R5K1 w - - 0 30|g3h4 h6g6 g1f1 e4g3 f1f2 g6d3|1153|discoveredAttack,exposedKing
6X4Wh|2r1r1k1/3N1p1p/q3pb1B/2pp4/pP2n3/P3P3/5PPP/1Q1R2K1 b - - 1 27|e4c3 d7f6 g8h8 b1h7|1100|fork,hangingPiece,mate,mateIn2
7RNq8|3r4/4q2k/6pp/1Bn2p2/R2p1P2/Q5PP/7K/8 b - - 1 31|d8b8 a4a7 b8b7 a7b7 e7b7 a3c5|1290|endgame,pin
4OOli|1k6/ppq5/2p1p2p/2Np2p1/2nP2P1/P1P4P/1P3n2/K1Q3N1 b - - 1 27|b7b6 c5a6 b8c8 a6c7|926|endgame,fork
98wKM|r1b5/p1pp1k1p/1pn2qp1/3Q4/3prP2/2P5/PP4PP/RNB2RK1 b - - 1 13|e4e6 f4f5 g6f5 f1f5 f6f5 d5f5|1155|pin
97K5j|8/ppp2k2/6p1/3r4/6Pn/3r4/PP1BNK1P/3R3R w - - 0 25|d2g5 d3f3 f2e1 h4g2|1217|mate,mateIn2
6z7o9|rn2kb1r/ppp1pppb/3q4/5P2/2PP2p1/8/PP4BP/R1BQK1NR w KQkq - 0 12|g2b7 d6b4 c1d2 b4b7|1123|fork
8k0If|6k1/1p1n1pp1/p1p5/3pr2p/8/PB1P1P1P/1PP3P1/5RK1 b - - 0 26|d7c5 d3d4 c5b3 d4e5|1098|endgame,fork
1m6OZ|5rk1/p4p1p/2q2np1/6Rb/3p1P2/1P1B2Q1/PKPR3P/8 w - - 0 28|f4f5 c6c3 b2b1 c3d2|1116|fork
5EOsH|8/8/5p2/pRB2kp1/1p5p/2b2P1P/r5P1/6K1 b - - 1 33|a2a3 c5b4 f5g6 b4a3|1158|discoveredAttack,discoveredCheck,endgame
9YqtA|5r1k/p4Bpp/b1p5/5p1Q/1P1R4/8/P1q3PP/7K b - - 1 33|a6e2 h5h7 h8h7 d4h4 e2h5 h4h5|1281|attraction,endgame,mate,mateIn3,pillsburysMate,sacrifice
2EVQD|8/8/3p4/4b3/kp2Kp2/3N4/P4P2/8 w - - 4 50|d3e5 d6e5 f2f3 a4a3|1297|endgame
36HjI|8/1p3pk1/1p2Bpp1/8/8/5PQP/nq3rP1/3R3K b - - 0 34|f7e6 d1d7 g7h6 g3h4|1118|endgame,mate,mateIn2
2dwb1|r3kbnr/pp2pnp1/2pq2pp/8/3P1Q1P/6N1/PPP2PP1/R1B1KB1R w KQkq - 1 12|f1c4 d6b4 c1d2 b4c4|1105|fork
3WyDL|8/8/kp6/2p2p2/5Bp1/2P5/prNR2PP/5K2 w - - 0 43|f1e2 b2c2 d2c2 a2a1q|1140|advancedPawn,endgame,promotion
8G8zQ|6rk/5R1p/p7/4p3/2P1Qn1N/1PN4P/P1B3rK/5q2 w - - 0 29|h4g2 g8g2 e4g2 f1g2|1293|mate,mateIn2
95qXJ|3r2k1/1b2bp1p/4pp2/pp6/8/nPPN4/P1B2PPP/3RR1K1 w - - 1 28|c2b1 a3b1 d1b1 d8d3|991|capturingDefender
7PWnA|r4k1r/1p6/p1n4p/3p1q1N/3n3p/8/PP3PP1/R2QR1K1 b - - 1 26|a8e8 e1e8 f8e8 h5g7 e8f8 g7f5|1150|attraction,exposedKing,fork
014p4|3rn2r/pp1q1pkp/2n1b1p1/1Np1p3/8/4N1P1/PP1QPPBP/R2R2K1 w - - 0 18|g2c6 d7d2 d1d2 d8d2|1176|
9xIi3|r1bq1bkr/pppp2pp/2n5/4pnN1/8/2NP1Q2/PPP2PPP/R1B1K2R b KQ - 3 9|d7d6 f3d5 c8e6 d5e6|1160|kingsideAttack,mate,mateIn2
6ZD7D|N7/p3k3/Q5p1/4p2p/6K1/4q3/PP4PP/8 w - - 0 40|g4h4 e3f4 g2g4 f4g4|1294|endgame,mate,mateIn2
3yTF0|7k/1pp1r3/1p1p1n2/3P2Np/rP6/P5RP/2q3RK/8 b - - 3 41|e7e2 g5f7 h8h7 g3g7|894|mate,mateIn2,vukovicMate
3WKw5|4r3/3r1k1p/pp2p3/2pn1pB1/7R/1P1P2QP/P1P2PPK/4q3 b - - 1 32|e8g8 h4h7 g8g7 h7g7 f7g7 g5d2 g7f7 d2e1|1265|discoveredAttack,discoveredCheck
0U7qT|1k2b2R/p1p5/4p3/N1QpP3/3P2p1/2P3P1/PPK1q3/8 w - - 2 34|c2b3 e2d1 b3a3 d1a4|1173|endgame,mate,mateIn2
3yf6E|1r2k3/2R2ppp/4P3/3K2PP/1p3P2/1Nn5/8/8 w - - 2 42|d5d6 c3b5 d6c6 b5c7|1175|endgame,fork
0tqId|2r2bk1/5ppp/1np2p2/1p6/1P1P3N/1bP3P1/qBQ2PBP/1R4K1 w - - 12 22|b1a1 a2a1 b2a1 b3c2|1178|
5hM0y|r1b2r1k/1pq3pp/2pb1p2/4p3/p1B1Q2N/P3P3/1P3PPP/2R2RK1 b - - 3 19|f6f5 h4g6 h7g6 e4h4|1111|clearance,kingsideAttack,mate,mateIn2,sacrifice
6WP09|r2qk1nr/1p2bp1p/p2p2p1/2pP1P2/3nN3/3P2Q1/PP1B2PP/4R1K1 b kq - 4 19|g8f6 e4f6 e8f8 d2h6|1177|mate,mateIn2,pin
2Evo4|r2q1r2/1b2p1kp/p2p2p1/2n3P1/1p2PP2/3B4/PPPQN3/R3K2R b KQ - 1 19|c5e4 d3e4 b7e4 d2d4 e7e5 d4e4|1196|clearance,fork
6YwYR|6rk/6pp/p7/4p2R/3bP3/p4Q1P/q4PPK/8 b - - 3 36|a2f2 h5h7 h8h7 f3h5|1161|attraction,endgame,mate,mateIn2,sacrifice
9wsKp|2r3k1/5pp1/Q2p4/P2Pp2q/3bP3/6P1/2rR1PB1/3R2K1 b - - 0 34|c2d2 a6c8 g8h7 d1d2|1137|hangingPiece,intermezzo
5fOmL|2r5/1p4pp/p1b2k2/4p3/3p3P/PP3BPK/2R2P2/8 b - - 1 41|f6e6 f3g4 e6d5 g4c8|993|endgame,skewer
1MSIZ|r5k1/1q3pp1/5n1p/1p1b4/2pP2N1/2P2P1P/2Q3P1/1B2R1K1 b - - 1 26|f6g4 c2h7 g8f8 h7h8|858|mate,mateIn2
2FfS3|5rk1/1P1n2pp/4p3/2P2n2/5B2/8/5PPP/1R4K1 b - - 0 29|d7b8 f4b8 f8b8 c5c6 f5e7 c6c7|1149|advancedPawn,endgame
35xkc|r2qr2k/p1p4p/1pQ2pp1/3P4/2P2n1P/2B1P3/PP3KR1/6R1 b - - 1 22|f4g2 c3f6 h8g8 f6d8|1144|fork
5Dbzz|2kr3r/1pp3pp/pbn5/2qN1p1b/2B1p3/P2PPN1P/1PPQ2P1/R4RK1 w - - 2 19|d3d4 c5c4 d5b6 c7b6|1089|hangingPiece
0vFqk|8/5pp1/1R2n3/4k3/6P1/r4PK1/2B5/8 b - - 6 58|e6g5 b6b5 e5f6 b5f5 f6e6 f5g5|1148|deflection,endgame
680JI|r2q3r/6k1/pn2p1p1/2pp2P1/1pP2P2/1P1P1P2/P3Q3/2KR3R b - - 1 22|d8e7 e2e5 g7f7 h1h8 a8h8 e5h8|1186|deflection
6ZRoE|8/1R2p2p/3pbkp1/8/4P2P/1P2KBP1/r4P2/8 w - - 4 29|b3b4 a2a3 e3e2 e6c4 e2e1 a3f3|1167|deflection,endgame
7pYZj|r3kb1r/ppp1pppp/2n3b1/1B2P3/3q1n2/2N2Q2/PPP1N1PP/R3K2R b KQkq - 1 10|f4e2 b5c6 b7c6 f3c6 d4d7 c6a8|1269|fork
1lK5g|8/6Rp/3Q1pk1/5p2/5P2/4K1P1/7r/1q6 b - - 1 43|g6h5 g7h7 h5g6 h7h2|1138|endgame,skewer
98s3X|6k1/p7/7p/6p1/5pP1/P1P2p2/1R2rP1P/2K5 w - - 1 29|b2e2 f3e2 c1d2 f4f3|1145|advancedPawn,endgame
3xGIk|r4r2/1b4k1/p3pnR1/1p6/8/1B6/PPP2P2/1K4R1 b - - 0 28|g7f7 g6g7 f7e8 g7b7|1288|skewer
7S5Zy|4r1k1/p1QR1pp1/5b1p/8/4p3/1P2B2P/1qP2PPK/8 w - - 0 28|d7f7 f6e5 e3f4 e5c7|1267|endgame,fork
03o4R|8/P2P4/4R3/3r2p1/r2k3p/4pB1P/8/4K3 b - - 2 55|d5d7 e6e4 d4c5 e4a4|1172|endgame,skewer
0TbpE|R7/6pk/5p1p/pp2nP2/4P3/4q2P/1PQ3P1/7K w - - 0 33|a8a5 e3e1 h1h2 e1a5|1191|endgame,fork
9Z2Eo|3r2k1/6pp/1N6/2p5/3pp2P/P1P1n3/1P1K1RP1/8 b - - 0 30|e3c4 b6c4 e4e3 c4e3 d4e3 d2e3|1291|endgame,hangingPiece
706gH|5k2/pp1r1pp1/1n2p1p1/2p5/2Pq4/1P2R3/P4Q1P/5RK1 w - - 6 34|e3e6 d4g4 f2g3 g4e6|1128|endgame,fork
8F1X5|4r1k1/ppp5/2b4p/5N2/8/2P4n/PP5K/R1B5 b - - 1 26|h3g5 f5h6 g8g7 c1g5|1093|endgame
5DSpd|6k1/5pp1/p6p/2B5/B1P1Q1b1/1P3Pq1/r5P1/5RK1 w - - 1 32|e4g4 a2g2 g1h1 g2h2|1161|endgame,mate,mateIn2
3xczV|r1b2b1r/ppp1k1p1/2nq1n1p/4p2B/2P1N3/5Q2/PP3PPP/R1B1R1K1 b - - 9 13|f6e4 f3f7 e7d8 f7e8|1157|mate,mateIn2
1MexA|r1bq1rk1/pp3ppp/2n5/3ppN1Q/8/P1PB4/2P2PPP/R4RK1 b - - 1 13|d8f6 f5e7 g8h8 h5h7|1081|kingsideAttack,mate,mateIn2
7SINO|r3k2r/pp3ppp/2nbpn2/1Np5/2P5/3q1N2/PP1P1PPP/R1BQ1RK1 w kq - 1 11|f3e1 d6h2 g1h2 d3f1|1274|deflection,kingsideAttack
70HrK|r4rk1/2q3pp/1p1bp3/p2p4/P2Pn3/1QP1PB1P/6P1/R1B2RK1 w - - 1 22|f3e4 d6h2 g1h1 f8f1|983|deflection,kingsideAttack,mate,mateIn2
02EhR|3rk2r/pp3pp1/4p3/4P2p/q2nQ2P/P3B3/5PP1/R4RK1 w k - 0 20|e4b7 d4e2 g1h1 a4h4|997|discoveredAttack,kingsideAttack,mate,mateIn2
1llOL|rnbq1rk1/pp2ppbp/4n1p1/2P5/2P5/3B1N1P/PP3PP1/RNBQ1RK1 w - - 1 10|c1e3 g7b2 d1c2 b2a1|1160|trappedPiece
5FRv0|4r1k1/pp6/2p2q2/4r1pQ/1PPR4/P6P/5PP1/3R2K1 w - - 1 32|d4d7 e5e1 d1e1 e8e1 g1h2 f6f4 g2g3 f4f2|1232|endgame,mate,mateIn4
1MifE|8/1b1B4/p7/1p4k1/1P1bpN2/6P1/P2K4/8 b - - 1 46|d4f2 f4h3 g5f6 h3f2|1130|endgame,fork
6XkvP|r1b1kb1r/5p2/p1p1p2p/3np1P1/2P1N3/8/Pq2BBPP/R2QK2R b KQkq - 1 15|d5c3 e4f6 e8e7 f2c5|1268|mate,mateIn2
9x5lM|6k1/p3qp1p/1p1Nb1p1/1Pp5/2PbQ3/6BP/5PP1/6K1 b - - 0 30|e7f6 e4a8 g8g7 d6e8 g7h6 e8f6|1251|endgame,fork
5fpfr|5rk1/5ppp/p7/8/2q2P2/5Q2/P5PP/R4K2 w - - 0 26|f1g1 c4d4 f3f2 d4a1|1059|endgame,fork
3vVMy|8/8/5R2/2P5/4kb2/1P6/P2r4/2K5 w - - 3 46|c5c6 d2d6 f6f4 e4f4 c6c7 d6c6|1167|discoveredAttack,discoveredCheck,endgame
1nVaz|5k2/5Pp1/p6p/1p3Qb1/8/P5BP/1r4r1/7K b - - 1 35|g2c2 g3d6 g5e7 d6e7 f8e7 f7f8q|1271|advancedPawn,attraction,endgame,mate,mateIn3,promotion
6ZjYk|r1b1r1k1/ppp2pp1/2n2q1p/8/3bN3/3B4/PPP3PP/R1BQR2K b - - 5 14|f6h4 e4f6 g7f6 e1e8|1113|discoveredAttack,kingsideAttack
66HIh|r1bq2k1/2p2ppp/p4P2/1p1p4/3P4/b1PB4/P1QN1PPP/4R1K1 b - - 0 16|d8f6 e1e8 a3f8 d3h7 g8h8 e8f8|1286|deflection,kingsideAttack,mate,mateIn3
9XRF5|3Q1bk1/4rq1p/8/1p4p1/1P1P4/4P2P/6PK/R7 b - - 4 37|e7e3 d8g5 f7g6 g5e3|1147|endgame,fork
2Ck2S|r2qr1kb/pb1n1p2/1p2p1NB/6P1/3p1P2/2PQ4/P1B5/R4RK1 b - - 0 20|d7c5 g6e7 d8e7 d3h7|1057|clearance,kingsideAttack,mate,mateIn2,sacrifice
0TJ7R|rn1qkb1r/1bp2pp1/pp2p2p/4P3/6n1/2NB1N2/PPPB1PPP/R2Q1RK1 b kq - 0 10|b7f3 d1f3 g4e5 f3a8|1144|fork
6XFwD|r1b3k1/6pp/2p1p3/p1NpP3/Pn1P4/8/3qBQK1/5R2 b - - 1 31|c8a6 f2f7 g8h8 f7f8 a8f8 f1f8|1127|backRankMate,mate,mateIn3,sacrifice
994rm|3Q4/R7/8/2n5/2n1P3/2k1q1PK/7P/8 w - - 11 52|d8d5 e3h6 h3g2 c4e3 g2h1 e3d5|1250|endgame,fork
0uwsl|3b4/3P1pk1/3B2p1/3B4/4PP2/6P1/2r5/5K2 b - - 0 47|c2b2 d6e5 g7f8 e5b2|971|endgame,fork
4NwJW|8/r7/8/3p4/PR1P1B2/3b1kPK/4pP2/4R3 w - - 1 41|b4b3 a7h7 f4h6 h7h6|836|endgame,mate,mateIn2
03jES|6r1/4k3/R3P3/p2p1R2/P2Pn2r/6P1/6K1/8 b - - 0 47|h4g4 f5f7 e7e8 a6a8|1155|endgame,mate,mateIn2
37R9t|8/5pkp/6p1/1R6/1PQ1p3/2Pnq3/6PK/8 w - - 0 41|c4d4 e3d4 c3d4 e4e3 b5a5 e3e2|1167|advancedPawn,endgame
2CuQ9|6k1/pb2r1pp/8/1R6/3B1P2/P7/2r2KPP/4R3 w - - 0 29|f2f1 b7g2 f1g1 e7e1|1141|deflection,endgame,mate,mateIn2
67nqM|r1bq1rk1/4b3/p2p2n1/1p1P3Q/5pN1/2P2P2/PP5P/R1B2RK1 b - - 0 22|c8f5 g4h6 g8g7 h6f5 f8f5 h5f5|1193|exposedKing,kingsideAttack
1LHzP|6k1/1r3pp1/3Bb2p/p2p1q2/2p5/P1P4P/3RNPP1/3Q2K1 w - - 0 29|d1c1 b7b1 d2d1 b1c1|969|pin
8IBuS|rnbq1r2/pp4p1/4p1k1/2bp2Nn/6Q1/1PN5/P1P2PPP/R1B2RK1 b - - 3 15|e6e5 g5e6 g6f7 e6d8|1028|discoveredAttack,discoveredCheck,fork
8jIzn|rn1k3r/pbp2Q2/1p1p3p/3P2p1/2Pb1n2/2N5/PP4PP/R3RK2 b - - 5 22|b8d7 f7e7 d8c8 e7e8 h8e8 e1e8|1154|backRankMate,mate,mateIn3,sacrifice
3yk3a|4r3/pkn5/1P5p/5pp1/3r4/4PP2/1R2KP1P/1R6 b - - 0 33|a7b6 b2b6 b7a7 b6b7 a7a8 b7c7|1168|endgame,fork
2fCSw|4r1k1/ppqb1pbp/6p1/3p4/3N1n2/1PP2P2/P1BQ2PP/R4NK1 b - - 10 22|e8e2 d4e2 f4e2 d2e2|1151|
37ZJz|1kr2r2/pp1Q3p/3p2n1/3Nb1B1/8/8/Pq4PP/1RR4K w - - 8 26|b1b2 c8c1 g5c1 f8f1|1089|mate,mateIn2
0udEz|1r1q1rkR/pbp1bp2/1p2pn2/6B1/3P4/3B4/PPP2PPP/R2Q2K1 b - - 8 18|g8h8 g5f6 e7f6 d1h5 h8g7 h5h7|1164|exposedKing,kingsideAttack,mate,mateIn3
3yb41|3r2k1/R4pp1/2p4p/1n6/2R5/6NP/PP4PK/4r3 w - - 3 27|a7b7 b5d6 b7b4 d6c4|1192|endgame,fork
8gbGm|2R3rk/p3r1pp/1p6/3Q1pq1/1P3N1n/P3P2P/5PP1/3R2K1 b - - 3 29|g8c8 d5d8 e7e8 d8g5|1138|kingsideAttack
8I7k9|r3n2r/pbp1q1p1/1pn1p3/4P1Nk/2P3pP/P2Q4/1P2NP1R/R3K3 b Q - 7 19|a8d8 e2f4 h5h6 d3g6|1204|mate,mateIn2
6ZWSn|r3k2r/ppp1qppp/5n2/3p1PB1/1b1n4/2N2PP1/PPP3BP/R2Q1RK1 w kq - 0 12|d1d4 b4c5 f1e1 c5d4|1158|pin
9WrBP|r2qk2r/pppbbppp/2n1pn2/6B1/Q1BP4/2N1PN2/PP3PPP/R4RK1 w kq - 7 10|a4b3 c6a5 b3c2 a5c4|1263|
2fBaG|rnb3k1/pp4p1/2p2r1p/3p4/3PR2q/1Q1B4/PP3PPP/5RK1 b - - 0 16|h4g5 e4e8 f6f8 d3h7|1211|clearance,fork
9Y8by|r4rk1/p1bn1ppp/1npqp3/3pN3/1P1P4/P2QP2P/1B1N1PP1/2R2RK1 w - - 4 18|c1c6 d7e5 d4e5 d6c6|1279|capturingDefender,intermezzo
3viBB|5rk1/1p6/2ppp2p/6p1/q1P1P3/2RQ2P1/5PP1/6K1 w - - 0 27|d3d6 a4a1 g1h2 a1c3|1010|endgame,fork
9vm2W|6k1/5ppp/4q3/4P3/p4Q2/7P/1Pr2rP1/1R4RK w - - 10 34|f4a4 e6h3 g2h3 f2h2|1285|endgame,mate,mateIn2,sacrifice
7rH7X|7k/p4Q1p/3pB3/1p2b2p/8/6qP/PP6/5K2 b - - 1 36|g3g7 f7e8 g7f8 e8f8|1112|endgame,mate,mateIn2
2FixY|6k1/5b1p/R7/1p1pB1p1/3P1p2/P4BPP/1Pr2n2/6K1 b - - 2 37|h7h5 a6a8 g8h7 a8h8 h7g6 f3h5|1257|endgame,exposedKing
5gSpt|4q1k1/4r3/1Q3p1p/p1p3n1/P1Pp2P1/1P1P1NN1/R5P1/5K2 w - - 1 37|f3g5 e7e1 f1f2 e8e3|1141|endgame,mate,mateIn2,triangleMate
97B1x|r1b2rk1/pp1n1pbp/3Np1p1/2qn4/5B2/2PB1N2/PP2QPPP/R4RK1 w - - 2 14|d6e4 d5f4 e4c5 f4e2 d3e2 d7c5|1044|hangingPiece,kingsideAttack
1LrEe|2r1k2r/4npp1/pnQ1p2p/1p1pP3/3P3P/5NP1/3N1P2/R1R3K1 b k - 0 28|c8c6 c1c6 e7c6 a1a6 e8d7 a6b6|1148|
6zI4f|r1bq3r/pp1p3p/2pb1knQ/8/8/4R3/PPP2PPP/4R1K1 b - - 1 21|d8f8 e3f3 d6f4 f3f4|1297|killBoxMate,mate,mateIn2,pin
3WbQU|r5k1/6pp/p2b2r1/1p3p2/2p1PP1q/P3P3/1PQ4P/RB3R1K b - - 2 22|f5e4 c2e4 a8d8 e4d5 g8h8 b1g6|1281|discoveredAttack,kingsideAttack
3XOts|8/p7/1pk1p3/3pP3/3Pb1PQ/8/PK3P1p/8 w - - 0 37|g4g5 h2h1q h4h1 e4h1 g5g6 h1e4 g6g7 e4h7|1044|advancedPawn,defensiveMove,endgame,promotion
4nTLO|8/4R3/3n2p1/3p2Pk/5P2/6rP/6K1/8 w - - 13 46|g2g3 d6f5 g3f3 f5e7|1105|endgame,fork
5fabV|r3k1nr/ppp2ppp/1b1p2q1/6B1/2B1P3/5Q1P/PP3PP1/R4RK1 b kq - 0 13|g6g5 f3f7 e8d8 f7f8 d8d7 f8a8|1241|attackingF2F7,skewer
3XsAL|r4rk1/ppp2pbp/2q1bnp1/4p1B1/1P2P3/P1NB1P2/2P1Q1PP/3R1R1K w - - 1 17|c3a4 c6a4 d3b5 a4a3|1157|hangingPiece
70pSA|r5k1/pp1q1ppp/2p2p2/2P4r/3P4/1B3P2/PP1Q1B1K/3R1b1R w - - 5 24|h2g1 h5h1 g1h1 d7h3 h1g1 h3g2|1158|attraction,exposedKing,kingsideAttack,mate,mateIn3
1m5Xk|8/7k/p1b4p/1pQ5/1P3P1P/P5r1/1q4R1/6RK w - - 0 41|c5c6 g3h3 g2h2 h3h2|1237|endgame,mate,mateIn2
67d0k|6k1/2p2qp1/2p4p/1pb1P3/p7/P1BQ3P/1PP2rPK/4R3 w - - 7 31|e1e4 f2g2 h2g2 f7f2 g2h1 f2g1|1161|attraction,endgame,mate,mateIn3,sacrifice
36Z8P|1r3rk1/1p2pp2/3p2p1/2pPb3/P1P3qp/2N1PN2/1P2QP2/R4R1K w - - 0 25|f1g1 g4h3 f3h2 h3h2|931|kingsideAttack,mate,mateIn2
98p7O|r2qr1k1/pp1bb2p/2n1p1pB/6N1/3Pn3/P2Q4/1P4PP/RB3RK1 w - - 0 19|d3e4 e7g5 h6g5 d8g5|1231|
4p1BN|Q7/5ppk/8/4q3/pP4P1/P1n1p3/1B2b1B1/4K3 w - - 3 42|b2c3 e5c3 e1e2 c3d2|1173|endgame
5eOSS|r1b3k1/2p3p1/p1P1p1Bp/3pP3/3P2pq/2N4r/PP2QP2/R1B2RK1 w - - 2 20|c1f4 h3h1 g1g2 h4h3|1121|kingsideAttack,mate,mateIn2
0TL5l|6k1/1R5p/p1p3pB/1n2b3/PP6/6PK/5r1P/8 b - - 0 44|b5d6 b7b8 g8f7 b8f8 f7e6 f8f2|1098|endgame,skewer
3VdoQ|4r1k1/2R4p/p3r1p1/1p6/8/1P3PQ1/P2q2PP/2R2K2 w - - 5 31|f1g1 e6e1 c1e1 e8e1 g3e1 d2e1|1169|endgame,mate,mateIn3
4m1Iw|1br2k1Q/1b4p1/p3p2p/1p6/1P3q2/P6P/5PP1/1B1RN1K1 b - - 3 38|f8f7 d1d7 f7f6 h8g7|1184|fork,mate,mateIn2
9vM3r|r6r/ppp2pkp/3p1q2/3Pp3/4P1p1/4QnN1/PPP2PK1/2R4R b - - 6 23|a8g8 g3h5 g7g6 h5f6|1083|fork
4mPYd|2r5/pp3k1Q/4pN2/3p2pb/1q1P4/2N5/Pr5P/1R5K b - - 0 29|f7f6 b1f1 b2f2 f1f2 h5f3 f2f3|1109|mate,mateIn3
2fWXp|rnb2k1r/ppp5/3p3p/6p1/3Q1p1q/3P2n1/PPP3P1/RNB1R1K1 b - - 3 15|h8h7 d4f6 h7f7 f6h8|1234|mate,mateIn2
3ViOQ|8/5N1p/p7/4R3/3Pb3/4k1P1/r1P5/6K1 w - - 1 37|f7g5 a2a1 g1h2 a1h1|880|endgame,mate,mateIn2,operaMate
4MHAZ|8/p5k1/1p3p1p/2p2Pp1/2P5/5P1r/PB2r2P/3R1RK1 w - - 1 31|f1f2 e2f2 g1f2 h3h2 f2e3 h2b2|1201|attraction,capturingDefender,endgame,skewer
0S0ib|6k1/1pb5/5ppP/8/1PP1P2P/5r2/3BR3/1r4KR w - - 2 38|g1g2 f3g3 g2f2 b1h1|1127|deflection,endgame
3W1DC|rnb1kb1r/p2pqppp/1p6/3Pp3/8/PN2BP2/1PP3PP/R2QKB1R w KQkq - 1 12|f1c4 e7h4 e3f2 h4c4|1023|fork
1lr2l|r2qr1k1/pb2bp1p/6pB/2p5/3p4/3B2QP/PPP2PP1/R3R2K b - - 1 17|e7h4 e1e8 d8e8 g3h4|1132|kingsideAttack
1o8HM|2r5/1b1p1p1k/p2P1Bpp/1p1qPp2/5P2/7R/P1r3PP/4Q1RK b - - 5 29|c2g2 h3h6 h7h6 e1h4|1255|attraction,mate,mateIn2,sacrifice
37JtO|2r5/p1r2pkp/3p1Rp1/3Bn3/2PK4/7P/P6P/5R2 b - - 2 30|e5c4 f6f7 g7h6 f7c7|1188|endgame
4LNw2|3r1rk1/1p5p/p2pPn1P/4nQp1/1q6/4B1P1/PPP2P2/R4RK1 b - - 0 25|f6e4 e6e7 f8f5 e7d8q|1284|advancedPawn,fork,promotion
37U9k|5rk1/5pp1/3p2qp/3N4/4R3/1PPQ4/1r3bPP/4R2K b - - 1 25|f2e1 d5e7 g8h8 e7g6 f7g6 e4e1|1151|fork
0R0wR|4k3/p1R1np2/3np2p/Pq1pN2Q/2RP4/4P2P/6rr/5K2 b - - 7 35|d6c4 h5f7 e8d8 f7e7|1279|attackingF2F7,mate,mateIn2,triangleMate
4Mjp0|8/1p3ppk/7p/7r/5P1b/5b1K/Q4P2/4R3 w - - 0 35|a2f7 h4f2 f7h5 f3h5|1231|discoveredAttack,discoveredCheck,endgame
5EyqN|5rk1/ppp4p/3p2p1/2PPp3/1P2P2q/5rR1/P1R2PKP/4Q3 b - - 1 26|d6c5 g3f3 f8f3 g2f3|1251|endgame
3xNF3|8/P4pk1/2Q1pq2/3p4/3P4/4P1bp/R5P1/4R1K1 w - - 2 37|e1f1 h3h2 g1h1 f6f1|1164|advancedPawn,deflection,endgame,mate,mateIn2
0S99e|6k1/3B1r1p/1p4p1/4Q1K1/5PP1/4P3/7q/8 b - - 0 46|f7d7 e5e8 g8g7 e8d7|973|endgame,fork
0sqS2|8/pQ3p1k/1b4r1/1p6/1P1pPB1q/3P3P/P7/R4RK1 w - - 0 33|g1h1 h4h3 f4h2 h3g2|1145|mate,mateIn2
0SK3g|r1b2r2/pp3pkp/2np1np1/2q1p2P/4P1P1/5P2/PPPQ4/2KR1BNR b - - 2 14|g6h5 d2g5 g7h8 g5f6|1078|deflection
0TXO1|1R6/2r5/8/3Bp3/1P3k2/3K4/2n3P1/8 w - - 3 44|b4b5 c2b4 d3d2 b4d5|1129|endgame,fork
4llkN|5r1k/ppp3pp/8/8/P1QP4/2P4q/B5Rb/4R1K1 w - - 1 29|g1h1 h2g3 h1g1 g3e1|1277|discoveredAttack,discoveredCheck
96VCX|r1r5/p1kn3p/1p1N2p1/3p4/QP1Nn3/8/P1P2P1P/3K4 w - - 7 27|d6c8 e4c3 d1e1 c3a4|1015|endgame,fork
8G68G|1b3rk1/5ppp/3q4/2p1p3/2Q5/1P3R1P/P4RK1/8 w - - 2 33|f3f7 d6g6 g2f1 f8f7|1235|endgame,intermezzo
7q8Fx|1nkrq3/ppp2R2/3p2p1/3Pb2p/1PP1p3/P3P3/6PP/4BQK1 b - - 5 23|d8d7 f7f8 e8f8 f1f8|1200|pin
67oaK|r5k1/1p3qpp/2p5/2Pb1p2/3Q4/6P1/1B5P/4R1K1 b - - 3 37|a8a2 e1e8 f7e8 d4g7|1205|deflection,endgame,mate,mateIn2,sacrifice
35Ua7|8/r5Qp/2kq2pP/2bNp1R1/4P3/3P1K2/5P2/8 w - - 13 51|g7f6 d6f6 d5f6 a7f7 f3g4 f7f6|1220|endgame,pin
4NtpU|r1bqk1nr/pp3ppp/n2b4/3Qp3/8/4B3/PPP1PPPP/RN2KBNR w KQkq - 0 6|g1f3 d6b4 d5d2 b4d2|1133|
7POCO|rnbqkb1r/ppp2ppp/5n2/3pN3/2B5/8/PPPPQPPP/RNB1K2R b KQkq - 3 6|d5c4 e5c6 d8e7 c6e7|1290|discoveredAttack,discoveredCheck
0R4ki|2rrn1k1/pp3p1Q/1q1pb1p1/8/4PR2/2BB3P/PPP3P1/5R1K b - - 0 20|g8h7 f4h4 h7g8 h4h8|1140|mate,mateIn2,operaMate
5ESJJ|4B3/8/7p/p6P/P4r2/2P1K1k1/5p2/5R2 w - - 10 54|e3e2 f4e4 e2d3 e4e8|1165|endgame,fork
98WsD|r1bq3r/3n1k2/1p1p1b2/2pPpQNp/2P3n1/P3P1P1/1R1BBPK1/1R6 b - - 3 25|f7e7 f5e6 e7f8 e6f7|910|mate,mateIn2
4MdLA|r4r2/pp3pk1/3qbp1p/8/7P/3BR3/PP3QP1/6K1 b - - 6 24|e6a2 e3g3 d6g3 f2g3|1143|
7Quzk|8/2RP4/3r2k1/8/pK6/P7/1P6/3b4 b - - 4 66|g6f6 c7c6 d6c6 d7d8q|1267|advancedPawn,deflection,endgame,pin,promotion
8GTiZ|6k1/6p1/p6p/1p1RNq2/5P2/1P6/P6P/7K b - - 0 35|f5f4 d5d8 g8h7 d8h8 h7h8 e5g6 h8g8 g6f4|1224|attraction,endgame,fork,sacrifice
8HLLU|r2q1rk1/ppp2bpp/2np1p2/2bN4/3PP1PB/5N1P/PP3P2/R2Q1RK1 b - - 0 15|f7d5 e4d5 c6e7 d4c5|1108|
6WjHx|8/2r2pp1/p2kP2p/1p1n4/3NR1PP/8/2P5/4K3 b - - 0 29|c7e7 d4f5 d6c5 f5e7|933|endgame,fork
5DL9M|2q1r1k1/3R1r1p/p1p2bp1/1p6/8/1Q2B3/PP3P2/K2R4 b - - 1 29|e8e7 d7d8 c8d8 d1d8|878|fork
5hVi1|5rk1/2n3p1/3b2Pp/1ppP1pB1/p4P2/P2Q3R/1q2P3/6K1 b - - 1 41|h6g5 h3h8 g8h8 d3h3 h8g8 h3h7|1168|attraction,endgame,mate,mateIn3,sacrifice
2f9qB|3k1b2/2p3p1/b7/p2Pr3/5p2/P1N2P2/1PP2KP1/R6R w - - 3 25|a1d1 f8c5 d1d4 c5d4|1141|endgame,mate,mateIn2,morphysMate
7QFsG|1k1r3r/pppbNpp1/8/4P2p/2B1PPn1/P5KN/1Pn3PP/R1B4R w - - 1 16|a1b1 h5h4 g3f3 c2d4|1205|mate,mateIn2
1lWUK|4r2k/2q2pb1/p2p3p/1p1r1P2/2n4Q/P3p3/1PP4R/3B2RK b - - 1 34|d5d1 h4h6 g7h6 h2h6|1257|kingsideAttack,mate,mateIn2,sacrifice
6Zvdx|r4n1k/pp2q1p1/4p2p/3pPn2/6P1/P2Q3N/1P3R1P/1B4K1 b - - 0 24|f5h4 f2f8 e7f8 d3h7|1244|kingsideAttack,mate,mateIn2,sacrifice
6xznm|rn1q1rk1/pp2bppn/6Q1/2pN4/2B1P3/3P3P/PPP3P1/R1B2RK1 b - - 0 14|f7g6 d5e7 g8h8 e7g6|1233|discoveredCheck,doubleCheck,kingsideAttack,mate,mateIn2
4NnwO|4Q1k1/6bp/4P1p1/2p5/1p1qp3/1P3B1P/5PP1/6K1 b - - 1 34|g7f8 e8f7 g8h8 f7f8|976|deflection,endgame,mate,mateIn2
9wmTg|1k1b1RQ1/8/p1q1K3/8/5P2/8/P7/8 w - - 9 56|e6f7 c6f6 f7e8 f6e7|1127|endgame,epauletteMate,mate,mateIn2
0sFjZ|1k2rr2/1p5p/p2Q2p1/8/4B3/8/PP4pP/4K3 b - - 5 31|b8a8 d6a6 a8b8 a6b7|1260|endgame,mate,mateIn2,pin
1mIKN|r7/5ppk/1p3qbp/2pR4/2P1p1P1/1P2P1N1/5PP1/3Q2K1 w - - 1 34|d5d6 a8a1 d1a1 f6a1|1260|endgame,pin
7Sc9H|2r3k1/5pb1/p5p1/3qp1Np/7P/2pPQ3/P1P2P2/1KR4R w - - 0 28|e3a7 d5b5 b1a1 b5b2|1002|mate,mateIn2,queensideAttack
9Y2nC|1k1r3r/ppq5/2n1Bp2/4p2p/Q3P2P/1R1p1P2/PPP5/2K4R w - - 0 25|b3d3 d8d3 c2d3 c6d4|1152|discoveredAttack,discoveredCheck,queensideAttack
5hJtg|r2qk2r/pp1n1ppp/2pb4/4N3/3PpP2/4P2P/PP2Q1P1/R1B2RK1 b kq f3 0 13|f7f6 e2h5 g7g6 e5g6 h7g6 h5h8|1235|
5gZPe|8/1p4R1/pkpQ1p2/4p3/5n2/1Pq3K1/P4P2/8 w - - 8 50|g3h2 c3h3 h2g1 f4e2|1214|endgame,mate,mateIn2
2f6mu|r1b1kbnr/pp1p1ppp/2nq4/3Np1B1/2B1P3/1Q6/PP3PPP/R3K1NR b KQkq - 5 8|c6d4 d5c7 d6c7 c4f7|1124|attackingF2F7,discoveredAttack,mate,mateIn2,sacrifice
5gyeR|r6r/1q1n2bp/2p1k1p1/3pPpB1/p2P4/2P2Q2/P4PNP/2K1R2R b - - 2 22|a8b8 g2f4 e6f7 e5e6 f7g8 e6d7|1109|advancedPawn,fork
8HSPG|8/p2R3p/1p3r1k/4ppN1/2p4P/5B2/r3PK2/8 b - - 1 34|e5e4 d7h7 h6g6 f3h5|1281|endgame,mate,mateIn2
6ZTnO|1k6/1p6/2q2p1p/p3p1p1/1b6/2p1BP1P/6P1/3Q2K1 b - - 0 40|c3c2 d1d8 c6c8 e3a7 b8a7 d8c8|1163|deflection,endgame
7p14z|2kr1bnr/ppp1pppp/2n5/5q2/3P3P/2N1BP2/PPP2P2/R2QKB1R b KQ - 0 8|c6b4 f1h3 f5h3 h1h3|973|pin
9Z8Mw|r4r1k/pp2q1p1/2np3p/2p1pbn1/2B5/3P1NBP/PPP2PP1/R2QR1K1 w - - 2 15|g3h4 g5f3 d1f3 e7h4|1000|discoveredAttack,kingsideAttack
2cOt4|7k/1q4p1/pb3pQp/4p2P/1P1r4/3P2R1/6P1/5R1K w - - 6 36|f1f6 d4h4 g3h3 h4h3|1194|endgame,mate,mateIn2,pillsburysMate,pin
5eH57|8/5pkp/3bpQp1/3p4/3P2N1/1q2P2P/6P1/7K b - - 1 39|g7g8 g4h6 g8f8 f6f7|1270|endgame,mate,mateIn2
7pRvl|6r1/pp5k/2p2p1p/3q1P2/4Q3/1P1P1n2/P1P2PPP/R3R1K1 w - - 5 30|g1f1 f3d2 f1g1 d2e4|1168|endgame,fork
7rNET|2r4r/p2n2pp/Pkp2p2/4p3/2R1P1P1/1N2K2P/1P3P2/3R4 b - - 2 26|h8d8 c4b4 b6c7 b4b7|1076|endgame,epauletteMate,mate,mateIn2
2cmt0|3r1rk1/p4ppp/1p6/2p5/4RQ2/P2q4/6PP/5R1K b - - 1 23|d8d4 f4f7 f8f7 e4e8 f7f8 f1f8|1229|endgame,mate,mateIn3,sacrifice
6zYIf|rn3rk1/pp3pbp/2p3p1/3bNqB1/3P4/2P5/PP2BPPP/R2Q1RK1 w - - 4 13|e5f3 d5f3 e2f3 f5g5|1003|capturingDefender
5hfCT|r2q1bk1/1b1n1Rn1/4p1QB/2ppP3/8/2N5/PP1N2PP/6K1 b - - 2 23|d7e5 f7g7 f8g7 g6g7|1175|kingsideAttack,mate,mateIn2
67IXJ|rnb2rk1/ppppqppp/5b2/4P3/3Q4/5N2/PPP1BPPP/RN2K2R b KQ - 4 8|b8c6 e5f6 e7e2 e1e2 c6d4 f3d4|1038|
0sf3x|8/4r3/p7/3p1k2/pP1Nb3/P1P1K3/8/6R1 b - - 8 48|f5e5 d4c6 e5e6 c6e7|1253|endgame,fork
7pLtb|r2qk2r/pp1b1p1p/3p4/1B2p3/8/2P5/PP3PPP/R2QK2R w KQkq - 2 14|d1d6 d7b5 d6e5 d8e7|1163|pin
9x5jS|r1bqr1k1/4bp2/p1n1pn1Q/1p1p2N1/3P4/P1NB3P/1PP2PP1/R3K2R b KQ - 2 14|e7f8 d3h7 f6h7 h6h7|1187|kingsideAttack,mate,mateIn2
6Z5Kh|4k3/7p/1p2b3/p2qN3/7P/4R1B1/5PPK/8 b - - 7 43|e8d8 e3d3 d5d3 e5d3|1185|endgame
2eViG|3q2k1/2r4p/1Q2p1pP/pB3bP1/P1Pp1P2/8/8/2KR4 w - - 0 34|d1d4 c7c4 d4c4 d8b6 c4c8 g8f7|1116|discoveredAttack,endgame
5gq0o|r1q2rk1/p1p2p1p/5P2/2pp1b1Q/4n3/2P2N2/PP1N2PP/R1R3K1 b - - 2 18|e4f6 h5g5 f5g6 g5f6|1142|fork
0rVr3|r1bq2kr/3p2pp/p1n2n2/1p1Np1N1/1b2P3/8/PPP2PPP/R1BQ1RK1 b - - 3 11|f6d5 d1d5 g8f8 d5f7|1161|kingsideAttack,mate,mateIn2
7PFbv|5rk1/pp2R1p1/3p2Qp/2p5/2P5/PPB2rKP/8/8 w - - 5 38|g3g4 f8f4 g4h5 f3h3|1194|deflection,endgame,mate,mateIn2
3wWYW|r4rk1/pp1nRp1p/2p1N1p1/8/3B4/2P4P/P1P2PP1/5K2 b - - 0 19|f7e6 e7g7 g8h8 g7d7 e6e5 d4e5|1117|discoveredAttack,discoveredCheck,endgame,fork
2cNUv|r6k/pRN3pp/3pB3/2bPq3/2P5/3Q4/P4rPP/5RK1 w - - 2 23|f1f2 e5e1 d3f1 c5f2 g1h1 e1f1|1199|intermezzo,mate,mateIn3,pin
7sNjl|3Qr1k1/ppp2pp1/7p/2N2q2/b7/5B2/PP4PP/3R2K1 b - - 0 24|e8d8 d1d8 g8h7 f3e4 f5e4 c5e4|1111|endgame,pin
7r4Xd|r5k1/p4ppp/8/2pQ2P1/7P/4q3/2P3K1/5R2 b - - 1 22|a8e8 d5f7 g8h8 f7f8 e8f8 f1f8|906|backRankMate,endgame,mate,mateIn3,sacrifice
3Xedu|1r1q1rk1/p5pp/1p1p4/1PpN2b1/P1P2nQP/2B5/5P2/R4RK1 w - - 2 25|g4g5 f4h3 g1g2 h3g5|1197|fork
5g07i|8/5pk1/1R2p1p1/4P2p/1p2B2P/2r2RP1/r4P1K/5b2 w - - 2 30|b6b4 c3f3 e4f3 a2f2 h2g1 f2f3|1155|capturingDefender,endgame,fork
7pq0O|2kr3r/pppq1ppp/5n2/4n3/2BP2b1/1Q2P1P1/PP3PP1/RN2K2R w KQ - 0 12|d4e5 d7d1 b3d1 d8d1|970|mate,mateIn2,operaMate
0uD8V|3r3k/p4Bbp/6p1/1Q3p2/3p4/2q3PP/P3RP1K/8 b - - 12 38|d4d3 e2e8 g7f8 e8d8|1218|endgame,pin
7SZc0|r5k1/1p4b1/p2p1r2/2pPp2p/P1P1P2q/NR3Pp1/1P1NR1b1/1B2Q2K w - - 2 28|h1g2 h4h2 g2f1 h2h1|1229|mate,mateIn2
1KsYe|4r2k/pp4p1/2p1r2p/2Pn4/3P3P/P4BB1/2Q1p1K1/4R3 w - - 0 45|g3e5 d5e3 g2f2 e3c2|958|fork
3vyFi|rnbqk2r/ppp2p2/3p2pp/8/4PPn1/2N5/PPPQ2PP/R3KBNR w KQkq - 1 11|h2h3 d8h4 e1d1 g4f2 d1c1 f2h1|1134|exposedKing,fork
8IHvO|4r3/1p3kpp/1n6/2b2p2/2P5/pP1RNP1P/P4BP1/6K1 w - - 0 37|e3f5 e8e1 g1h2 c5f2|1287|deflection,endgame,pin
4MAuq|r3kn2/ppqb4/4p1p1/2b2pB1/3QpP2/2N1P3/PPP3PP/2KR3R w q - 1 18|d4c4 c5e3 c1b1 c7c4|690|discoveredAttack,queensideAttack
0rZJ8|r2q1k1r/1b1np1b1/p2p1nQ1/1p4Np/3P1B1P/2P5/PP1N1PP1/R3K2R b KQ - 2 14|d8e8 g5e6 f8g8 g6g7|1195|mate,mateIn2
9xxlI|3r2k1/6p1/4p2p/Qp3p2/3qB3/PP3P1P/6PK/2R5 w - - 0 33|e4c2 d4f4 h2h1 f4c1|944|endgame,fork
6Wwu9|r3k2r/pp1b1ppp/2n2n2/qBbN4/8/5N2/PPPB1PPP/R2QK2R b KQkq - 0 10|a5b5 d5c7 e8f8 c7b5|1070|fork
6YLQx|r4rk1/5p2/2bb1n2/p2p1N2/PppP4/2P3PP/1P2RP1N/4R1K1 b - - 2 26|d6c7 f5e7 g8h7 e7c6|1167|fork
8gjbl|r4rk1/pp1qnpp1/5n1p/2bp4/3N3Q/2P1B3/PP3PPP/RN3RK1 b - - 9 13|e7f5 d4f5 d7f5 e3c5|1170|discoveredAttack
6YgQg|2rr2k1/4bppp/q3p3/pp2P3/2Np1B2/1P1Q4/5PPP/R4RK1 w - - 0 24|a1a5 b5c4 a5a6 c4d3|1239|
8GTxU|r4rk1/1p2npp1/p3p1qp/3p1b2/3Pp3/P1P1P2P/1PBN1PPK/RQ3R2 w - - 5 17|f2f3 e4f3 f1f3 f5c2|1216|discoveredAttack
6yxFv|rnbqkb1r/ppp2ppp/5n2/3pN3/2B5/4Q3/PPPP1PPP/RNB1K2R b KQkq - 3 6|d5c4 e5c6 d8e7 c6e7|1250|discoveredAttack,discoveredCheck
4L5ry|6r1/5p1k/5P1p/8/P3P2P/3P1RPb/1r6/R2B3K w - - 3 31|a4a5 h3g2 h1g1 g2f3 d1f3 g8g3|1184|capturingDefender,endgame,fork
2EPg1|6k1/5pp1/7p/2PQ4/6q1/r7/6PP/4R2K b - - 0 34|g4b4 e1e8 g8h7 d5f5 g7g6 f5f7|1263|endgame,mate,mateIn3
4lqFW|8/pR5p/4p1kq/4Pp2/2Pr1p2/3r3P/P6K/4B1Q1 b - - 5 42|h6g5 b7g7 g6g7 g1g5|1238|attraction,deflection,endgame
8FAKA|4rr2/5pk1/p1N4p/8/2p5/P5nP/1PP2RP1/2R3K1 w - - 0 30|c2c3 g3e2 f2e2 e8e2|989|endgame,fork
70MGE|2kr3r/2p3R1/p1b1N3/1p2Pp2/1P1P4/n1K5/7P/6R1 b - - 0 36|d8d7 g7g8 h8g8 g1g8 c8b7 e6c5|1116|
3WfRf|r3kbn1/pb1p1p1r/1p2p3/3qP3/3N1BQ1/2P2P2/PP4KP/RN3R2 w q - 1 17|g4g8 h7g7 g8g7 f8g7|1126|fork
4NqNg|r2qr1k1/pbp1pp1p/1pn3p1/4N3/8/1PQP2P1/P3PPBP/R4RK1 b - - 0 15|d8d4 c3d4 c6d4 g2b7|1140|
37DHh|6r1/1q2kp1p/1b2p1p1/1p2P3/8/1P6/P3QPPP/2RR2K1 w - - 4 28|e2b5 b6f2 g1f2 b7b5|910|discoveredAttack,endgame
7sUbC|4r1k1/5ppp/p7/1p6/3B2n1/PBN5/1P3PPq/R2R1K2 w - - 2 22|c3e2 h2h1 e2g1 g4h2|1266|mate,mateIn2
36eN2|3R4/1p4pk/pB5p/2P5/1P4PK/4r2P/8/8 w - - 2 48|c5c6 g7g5 h4h5 e3h3|1168|deflection,endgame,mate,mateIn2
0QgXC|3r2k1/p1pr2pp/3bp3/1Pp2p2/2P1N3/7P/P2R1PP1/3R2K1 w - - 0 28|e4c5 d6h2 g1h2 d7d2 d1d2 d8d2|1210|discoveredAttack,endgame
64oC8|7r/2prk1pp/pq1b1P2/1p2p3/1P2N2P/2P2Q2/P4P2/R5K1 b - - 0 24|g7f6 f3f6 e7e8 f6h8 d6f8 e4f6 b6f6 h8f6|1126|fork
8HvPF|4r2k/p5pn/1pP1q2p/2p5/2P1N3/6P1/P3QP1P/4RK2 w - - 3 30|e4c3 e6h3 f1g1 e8e2|1081|discoveredAttack,endgame
9wm8W|r1b2rk1/ppp3p1/3bp2p/3p4/3n1nQq/PBNP4/1PP3PP/R1B2RK1 w - - 2 16|g4h4 f4e2 c3e2 d4e2 g1h1 f8f1|1283|kingsideAttack,mate,mateIn3
9XbQk|3r2k1/3r1p1p/5Pp1/1pb1pnP1/2p4Q/2P2R2/1P5P/6RK w - - 4 34|h4e1 c5g1 h1g1 d7d1 f3f1 d1e1|1277|pin
367w9|8/2QP1pkp/4bqp1/p7/4p3/P3p3/6PP/5BK1 w - - 0 36|d7d8q f6f2 g1h1 f2f1|1096|deflection,endgame,mate,mateIn2
0RpxK|r4rk1/pp5p/2qp4/2pn1pQ1/2P5/2PP2P1/P5K1/R6R b - - 1 23|g8h8 h1h7 h8h7 a1h1|1166|attraction,kingsideAttack,mate,mateIn2,sacrifice
7S78R|6k1/5rb1/5p2/2Rp1P2/p2q3R/4p1Pp/1P3Q1P/6K1 w - - 0 44|f2c2 e3e2 h4d4 e2e1q|1153|advancedPawn,discoveredAttack,discoveredCheck,endgame,mate,mateIn2,promotion
4LpZC|3k1r2/ppp5/8/2p3K1/b7/1B1P4/PPP2r2/4R1R1 w - - 9 30|b3a4 f8g8 g5h6 f2h2|1283|endgame,mate,mateIn2
99PeR|8/3R1Bpk/2p4p/1p6/6PK/5r1P/P7/8 w - - 1 33|d7d6 g7g5 h4h5 f3h3|1234|deflection,endgame,mate,mateIn2
2fsMp|2k1r3/1R4b1/6p1/2p2p1p/7P/5B2/r4PP1/1R4K1 b - - 1 28|g7d4 b7b8 c8d7 b1b7 d7d6 b8e8|1192|deflection,endgame,exposedKing
6YBVn|rnq1r3/pp3ppk/2p5/8/3P3P/1Q5b/PP3P1P/R1B1R1K1 w - - 0 17|e1e8 c8g4 b3g3 g4d1 e8e1 d1e1|1178|kingsideAttack,mate,mateIn3
7PuEK|2kr4/p2q2b1/1pp1Nn1p/4pQp1/B7/6PP/PPP3P1/2K2R2 w - - 2 24|a4c6 d7d2 c1b1 d2d1 f1d1 d8d1|1128|backRankMate,mate,mateIn3,sacrifice
3XblV|rnb1kb1r/pp2pp1p/2pq1p2/8/2BP4/8/PPP2PPP/R1BQK1NR w KQkq - 2 7|d1h5 d6b4 c2c3 b4c4|1123|fork
66UtE|8/ppp5/8/6k1/2n5/2P3K1/1P1p4/3R4 w - - 0 39|b2b3 c4e3 d1d2 e3f1 g3f2 f1d2|1167|endgame,exposedKing,fork
4pLQ1|r2qk2r/p2n1ppp/1p2p3/1B1pPb2/4n3/PN2P3/1P3PPP/R1BQK2R w KQkq - 1 12|f2f3 d8h4 g2g3 e4g3 h2g3 h4h1|1229|
5Emiv|3r3r/pp3pk1/2p1b1p1/4p3/2P1P1Pq/2NP1Q2/PP3RK1/3R4 b - - 1 28|e6g4 f3f7 g7h6 d1h1 h4h1 g2h1|1286|pin
2dg9U|1r1qr1k1/p1p1ppbp/1p1p1np1/6B1/4P3/P1NPQ3/1PP2PPP/1R3RK1 w - - 4 14|g5h6 f6g4 e3h3 g4h6|989|
3Wewb|N1k4r/pp3p2/3p4/4n2b/4P2R/3P2Pp/PP6/5R1K w - - 1 28|h4h3 h5f3 h1h2 e5g4 h2g1 h8h3|1167|deflection,endgame,exposedKing
0QhFQ|r3r1k1/ppq2p1p/6p1/2PpBb2/3P2n1/3B4/PPQ2PPP/RN2R1K1 w - - 3 17|e5c7 e8e1 d3f1 f5c2 b1a3 e1a1|1224|hangingPiece
9x9AI|r1k2r2/ppp3Qp/2p5/2b1P1B1/2B3bq/3P4/PPP2nPP/RN3RK1 w - - 2 13|g5h4 f2h3 g1h1 f8f1|1053|backRankMate,deflection,discoveredAttack,discoveredCheck,doubleCheck,mate,mateIn2
3YcMI|4r1k1/ppp2ppp/8/3P4/3Q4/1P1R1PqP/P5P1/4rRK1 w - - 3 26|f3f4 e1f1 g1f1 e8e1|1131|attraction,endgame,killBoxMate,kingsideAttack,mate,mateIn2
7Q7sx|Q7/6qk/6p1/p1p1p3/P2n4/8/1n3PP1/3R1RK1 w - - 1 38|d1b1 d4e2 g1h1 g7h6|960|endgame,mate,mateIn2
9wzXK|5rk1/p4r1p/1p1p1q1b/2p3p1/5N2/2P1P1P1/PPQ2PKP/R4R2 w - - 0 20|f4d5 f6f3 g2g1 f3d5|1185|fork
7oehe|2r1k3/1p3ppp/1P2p3/B3Pb2/2Pn4/3n1B2/6PP/3R1NK1 w - - 10 27|f3b7 d4e2 g1h1 d3f2|1155|mate,mateIn2
8FLjP|r1b1r3/1p5k/p1q1pQpb/3p1n2/8/3PR3/BBP2PPP/1R4K1 b - - 6 27|f5e3 f6f7 h6g7 f7g7|1263|mate,mateIn2
5dvpM|8/2k4q/3r4/2Q5/8/8/8/4K3 b - - 1 66|c7d7 c5a7 d7c6 a7h7|997|endgame,skewer
5ByEe|2r4r/1p2qk2/p3p3/3pPp2/1P3R2/P2Q4/6PP/5RK1 b - - 5 31|e7g5 f4f5 e6f5 f1f5|1020|endgame,sacrifice
7PmcQ|r4rk1/2pqbpp1/p2p3p/3NN3/1p6/1P4PP/1PP3P1/R2QK2R b KQ - 0 18|d6e5 d5f6 e7f6 d1d7|1162|discoveredAttack
1LaoW|2r5/pp4k1/7R/2b5/8/1B5P/PP1r1PP1/R5K1 w - - 1 30|h6h4 c5f2 g1h2 f2h4|1124|endgame,fork
6yWr9|r1b2rk1/p4ppp/2q2b2/3N4/3p4/5Q2/PPP2PPP/R4RK1 b - - 1 14|f6d8 d5e7 d8e7 f3c6|1273|discoveredAttack
6x4yg|2k3r1/Qp6/2b1p2p/5p2/6q1/2P3P1/PP1N1P1K/R3R3 w - - 1 24|e1e6 g4h5 h2g1 h5h1|1142|mate,mateIn2
7Q5ZN|2r3k1/2P1Q1p1/5p1p/8/2q5/6RP/6PK/8 b - - 3 43|c4f7 e7d8 c8d8 c7d8q|1178|advancedPawn,endgame,promotion
8hidd|r2q1rk1/pp3pbp/3pbnp1/3Np3/2PpPP2/1P1P2P1/PB4BP/R2Q1RK1 b - - 0 13|e6g4 d5f6 g7f6 d1g4|1090|kingsideAttack
0rTvQ|r4bkr/1p4p1/p2p4/2n4p/1qPQ2P1/8/PB3PP1/R4K1R b - - 0 24|h5g4 d4d5 c5e6 d5e6|1171|kingsideAttack,mate,mateIn2
8ju0i|6k1/1pp2pp1/2n4p/p1q5/4B1P1/5N2/PPP3P1/R1KR4 w - - 0 22|d1d5 c5e3 d5d2 e3e4|1260|endgame,fork
1nWzz|r2r4/5pbk/p3b2p/q1Q3pP/3BP1P1/P1p2P2/2P1B3/2KR3R b - - 2 24|g7d4 c5a5 d4e3 c1b1 d8b8 b1a1|1299|defensiveMove,hangingPiece
4lzuo|r3kbnr/1bp2ppp/p2p4/1p1P4/8/1P1NB3/1PP2PqP/RN1QKR2 b Qkq - 0 12|b7d5 d3f4 d5f3 f4g2 f3d1 e1d1|1125|
8Gm0B|8/7k/1n2P1b1/3p4/1P5N/pP6/P1r1QK2/8 w - - 3 48|h4g6 c2e2 f2e2 h7g6 e6e7 g6f7|1125|endgame,intermezzo
7Qs8j|r2q3k/1b4p1/1pn1p1B1/2b1P1pQ/p1Pp1r2/P3nN2/1P5P/R1B3RK b - - 1 26|h8g8 h5h7 g8f8 h7h8 f8e7 h8g7 f4f7 g7f7|1296|deflection,kingsideAttack,mate,mateIn4
5Fqrt|6k1/1b4p1/p1p1pr1p/1p6/3P1n2/2P3q1/PPBQ2P1/4RRK1 w - - 0 31|e1e3 f4h3 g1h1 f6f1|1259|deflection,discoveredAttack,kingsideAttack,mate,mateIn2,pin
8jDu3|4rbk1/2RR4/1B2p1pp/4P3/p3NP2/n5K1/1q4PP/8 b - - 5 35|b2b6 e4f6 g8h8 d7h7|1151|arabianMate,fork,mate,mateIn2
66WTG|3r1rk1/1pp1qppp/p2bpn2/8/1PBnP3/P1N4P/5PP1/R1BQR1K1 w - - 0 14|d1d4 d6h2 g1h2 d8d4|972|discoveredAttack
70jIu|5r1k/4q2r/p3p3/1p1pP1pQ/3P1p2/P1P2R1P/1P4P1/5RK1 w - - 5 31|h5g4 h7h4 g4h4 g5h4|1171|endgame,trappedPiece
3wtgl|r3k2r/2pqnp1p/4p1pb/3pP3/3P1n2/N1B2N2/PP1Q1PPP/R4RK1 w kq - 6 18|g2g3 f4h3 g1g2 h6d2|953|discoveredAttack
9YkQP|r1bq1rk1/pp3ppp/2pb4/3B4/3Q4/8/PPP2PPP/RNB1R1K1 w - - 0 11|d5b3 d6h2 g1h2 d8d4|1105|discoveredAttack,kingsideAttack
7qv7V|r1b1k1nr/ppqn3p/2p1p3/3pb1p1/7B/P1N2N1P/1PP2PP1/R2QKB1R w KQkq - 0 11|f3e5 c7e5 f1e2 g5h4|1100|
4luLe|2r5/p4k2/2P3pp/2R2p2/2R1p3/P3P1P1/2Q2PKP/qr6 w - - 3 29|c4d4 b1g1 g2h3 a1f1 h3h4 g6g5 h4h5 f1h3|1208|endgame,mate,mateIn4
0siDM|2q5/2k2Q2/2np4/p1p1p3/Pp2P1n1/1P1P2P1/2P4P/5BK1 b - - 10 39|c8d7 f7d7 c7d7 f1h3 d7e8 h3g4|1194|endgame,pin
6zBmc|1b2r1k1/2q3p1/2P1pn1p/pP1p4/3P4/3Q3P/1P2RPP1/4R1K1 w - - 1 35|e2e6 c7h2 g1f1 h2h1 f1e2 e8e6|1124|interference,kingsideAttack
2gHfA|rnbqkb1r/pppp1pp1/7p/4N3/2B1n3/5Q2/PPPP1PPP/RNB1K2R b KQkq - 1 5|e4d6 c4f7 d6f7 f3f7|1296|attackingF2F7,mate,mateIn2
2ci7G|r1bqkbnr/pp1n1ppp/4p3/3pP3/3P4/1P3P2/P2N2PP/R1BQKBNR w KQkq - 1 9|f1d3 d8h4 e1e2 h4d4|1278|
96bLA|3Q4/8/p7/2p2kP1/1pP2PRp/2bK3P/4R3/3r4 w - - 1 67|e2d2 d1d2 d3e3 d2d8|1049|endgame,skewer
1mODy|r2qk2r/p4ppp/8/3Q4/2b1n3/5N2/PP3bPP/RNB2K1R w kq - 0 17|d5c4 d8d1 f3e1 d1e1|957|mate,mateIn2
96rYT|rnbq1rk1/pp2bppp/2p1pn2/8/2NP4/1P2PN2/P4PPP/R1BQKB1R w KQ - 1 8|c1a3 e7a3 c4a3 d8a5 d1d2 a5a3|1299|fork
8G79B|1k6/p7/Qpp2r2/3n4/8/6PK/7P/8 w - - 1 41|a6c4 f6h6 h3g4 d5e3|1251|endgame
8jc9F|3r4/5p2/B4qk1/1P4pp/4Pp2/5P1P/1b4P1/1Q3NK1 b - - 1 32|d8b8 e4e5 f6f5 b1b2|1177|discoveredAttack,discoveredCheck,endgame,interference
8ji1D|4rr2/pQp3kp/4R1p1/2q5/8/2P5/PP3PPP/5RK1 w - - 3 22|e6c6 c5f2 f1f2 e8e1 f2f1 f8f1|1263|endgame,mate,mateIn3,sacrifice
5FR2O|5r2/p1p3kp/1p1q4/3r4/1P2Q3/P3p3/R5PP/5RK1 w - - 0 26|f1f8 d5d1 f8f1 d1f1 g1f1 d6d1|1159|attraction,endgame,mate,mateIn3
38Vpe|6rk/1p4p1/p4nRp/4bP1P/P3q3/1Q6/5PR1/7K b - - 5 37|f6h5 g6h6 g7h6 b3g8|1291|mate,mateIn2
6Z5Th|r4rk1/1p3ppp/p1b1pB2/b2pP2N/P2q4/8/1PQ2PPP/R4RK1 b - - 1 19|g7f6 h5f6 g8g7 c2h7|940|kingsideAttack,mate,mateIn2
3x4IA|r1bq1rk1/4npbp/p4np1/1pP1p3/1P1pN3/P2P2P1/1B2NPBP/1R1Q1RK1 b - - 1 15|c8b7 e4f6 g7f6 g2b7|983|discoveredAttack
8hO9A|1k5r/np1rqppp/p2Np3/2P5/1PR5/4Q3/P4PPP/3R2K1 w - - 1 30|c5c6 d7d6 d1d6 e7d6|1095|
9ynPi|5k2/4N2Q/p2p4/n1pP4/1qn5/6P1/P2N1P1P/6K1 b - - 0 29|b4d2 e7g6 f8e8 h7e7|1273|endgame,mate,mateIn2
2FRwg|6rk/2P5/3q1p1p/5B2/2Q3K1/6PP/8/2R5 w - - 4 39|g4h5 g8g5 h5h6 d6f8|1191|endgame,fork,mate,mateIn2
3YE1S|6k1/pppr2b1/2n1N1p1/2P1P2p/2KP4/5r2/PP6/4R1R1 b - - 4 29|g8h7 e6g5 h7h6 g5f3|941|fork
1Lo75|3r1k2/7p/8/1R6/1P4B1/2b5/P2p1PPP/6K1 w - - 0 38|g4d1 d8e8 g2g4 e8e1 g1g2 e1d1|1186|endgame,fork,quietMove
0U0jr|4bbk1/1p4p1/p2p1p1Q/3n1N2/3Bq3/P1P5/6R1/6K1 b - - 1 31|e8c6 g2g7 f8g7 h6g7|1146|mate,mateIn2
6xuya|7k/6q1/1p6/n2pPQbp/2pP2Np/2P2p1P/P4P1K/4B3 w - - 0 44|g4f6 g5f4 f5f4 g7g2|1186|clearance,endgame,mate,mateIn2,sacrifice
1o9Mn|rnb2k2/ppp3pp/1q3r2/3B4/5Q2/8/PPP2PPP/R1B1R1K1 w - - 2 16|f4e4 b6f2 g1h1 f2f1 e1f1 f6f1|1054|backRankMate,mate,mateIn3,sacrifice
2FWRc|4r1k1/p1p1qpp1/2p3np/8/P3Q3/2N5/1PP2PPP/3rR1K1 w - - 0 21|e4e7 d1e1 e7e1 e8e1|1292|backRankMate,endgame,fork,mate,mateIn2,xRayAttack
0v7ut|1r4k1/pBpn1ppp/1b6/8/4P3/1P5P/PBPr1PP1/2R1R1K1 w - - 1 20|b7d5 b6f2 g1f1 f2e1 f1e1 d2g2|1249|discoveredAttack,fork
0UYuW|b3R3/7Q/p1p2ppk/2P5/5Pq1/P7/1r4PP/4R1K1 b - - 0 32|h6h7 e1e7 h7h6 e8h8|1184|endgame,mate,mateIn2
4LUmc|5k2/R7/5p2/3PNP1p/7P/3r4/6PK/4q3 w - - 4 55|e5d3 e1h4 h2g1 h4d4 d3f2 d4a7|1123|endgame,fork
5EBfV|1Rkrr3/3b1pbp/2n5/N4P2/2Q5/2P2q2/PPB5/1K1R4 b - - 1 27|c8b8 c4b5 b8a7 b5b7|1263|mate,mateIn2,queensideAttack
6Xv8x|2kr3r/pbp1nN1p/1p6/nq2p3/8/P2p1PB1/1PPQ2PP/2KRR3 b - - 1 21|d3c2 d2d8 h8d8 d1d8|1147|mate,mateIn2,queensideAttack
0stQQ|2rq1rk1/4bppp/p2p4/1p2p3/3nB3/P1Q1BN2/1PP2PPP/2KR3R w - - 1 16|c3d2 d4b3 c1b1 b3d2|1279|pin,queensideAttack
8FbNh|r3rk2/2p2pp1/p1n1q2p/1p1p4/1P1P4/P1NBP1bP/3B2P1/R2QK2R w KQ - 0 19|e1e2 c6d4 e2f1 e6f6 d1f3 d4f3|1180|pin
01i0G|6k1/8/p2b1q2/1p1p4/1P1P3p/P2Q2P1/5PK1/4R3 w - - 0 38|d3f3 h4h3 g2h3 f6f3|1268|deflection,endgame
9y43Z|r4r2/ppkb4/4pp2/4n3/2P2q2/Q5R1/P5PP/4R2K b - - 3 30|e5c4 a3c5 c7b8 c5f8|1187|interference
03xmY|1RQ2bk1/7p/3p1rp1/2p5/P1P1p3/8/q4PPP/1R4K1 w - - 2 35|c8c6 a2f2 g1h1 f2f1 b1f1 f6f1|1163|backRankMate,endgame,mate,mateIn3,sacrifice
980Vq|8/pp2k1p1/3p1p2/5n2/3P2q1/2P5/PP3Q2/5K1R w - - 0 33|f2e2 g4e2 f1e2 f5g3 e2f3 g3h1|1289|attraction,endgame,exposedKing,fork
3YrtA|r3k2r/2p2ppp/p1p5/8/3BPn2/3P1q1P/PPPQ1P2/R3K1R1 w Qkq - 1 17|g1g7 f3h1 g7g1 h1g1|1267|mate,mateIn2
1nzFG|4Q3/6pk/p6p/8/3P4/5P2/PPrq2rP/4R1RK w - - 4 33|e8h5 g2h2 h5h2 d2h2|1188|endgame,fork,mate,mateIn2
9yOpS|3q2rk/ppR1NQbp/3pp1p1/8/3P4/4P2P/PP4P1/6K1 b - - 3 23|g8f8 e7g6 h7g6 f7g7|967|endgame,kingsideAttack,mate,mateIn2
01Yqt|8/2p5/3b2kp/3p2p1/P3p1K1/1P2R2P/1B4P1/8 w - - 2 36|h3h4 h6h5 g4h3 g5g4|1186|endgame,mate,mateIn2
4Ne2s|3r1nk1/p2r1pp1/1p1N4/2q1PQ2/P1pR1P2/2P3R1/1P4P1/6K1 w - - 3 31|g1h2 d7d6 d4d6 d8d6|1268|
3WVMc|2k1r3/1p6/p2q2p1/2pP1p2/2P5/PQ4P1/KP1R3R/2r5 b - - 4 36|e8e1 h2h8 c8c7 h8h7 e1e7 h7e7 d6e7 d5d6|1246|endgame,queensideAttack
6WISe|1r4k1/pp3ppp/2N5/3r4/2Q5/3n2P1/P2q1P2/1R2R1K1 w - - 1 25|c4d5 d2f2 g1h1 d3e1|1156|
8h8IN|2r1kb1r/pb1p3p/1p1Ppp2/1B6/5p2/5N2/PP4PP/1K1RR3 b k - 5 20|e8f7 b5d7 c8d8 d7e6|1149|
6xFa9|1b1r4/p3kpp1/bp5p/3P3P/4BPP1/4B3/P1R3K1/8 b - - 0 31|a6b7 d5d6 d8d6 e4b7|1124|discoveredAttack,endgame
2ESXA|2r5/3n2pp/1p4k1/1R1P1p2/4N3/2q3P1/5PPK/1Q6 b - - 0 31|f5e4 b1e4 g6f7 e4e6 f7f8 e6d7|1197|endgame,exposedKing,fork`.split("\n"),
  endgame: `01srl|2r1r3/pQ5p/5kp1/1P6/P7/8/5PPP/4R1K1 w - - 1 34|e1e8 c8c1 e8e1 c1e1|801|backRankMate,endgame,mate,mateIn2,queenRookEndgame
7qUtv|8/8/8/3Bpbp1/8/2k1K1P1/8/8 b - - 35 69|c3c2 d5e4 f5e4 e3e4|871|bishopEndgame,endgame
3WTue|8/PP5R/8/8/5pp1/2P1k3/r7/4K3 w - - 1 55|b7b8q a2a1 b8b1 a1b1|879|endgame,mate,mateIn2,queenRookEndgame
2e02j|8/p4p1p/6p1/3k4/4R3/4K3/PP3PPP/2r5 w - - 1 28|e4e7 c1e1 e3d3 e1e7|907|endgame,rookEndgame,skewer
8G5Ca|8/5pk1/1p4p1/pBp1P3/P1P2PP1/4b1K1/8/3bB3 w - - 9 43|e1f2 e3f2 g3f2 d1g4|932|bishopEndgame,endgame
9x1xE|5B2/6p1/p6p/1p3k2/1P6/5K1P/1b3P2/8 b - - 1 37|f5e5 f8g7 e5e6 g7b2|943|bishopEndgame,endgame,skewer
65OzK|8/5pkp/2p5/q7/1p1P1R2/1P6/P4PP1/4R2K w - - 2 35|e1e2 a5h5 h1g1 h5e2|943|endgame,fork,queenRookEndgame
1LDYI|8/5KPk/5P2/8/8/1p6/2p5/8 b - - 0 68|c2c1q g7g8q h7h6 g8g6|955|advancedPawn,endgame,mate,mateIn2,promotion,queenEndgame
3W9cn|8/5p2/p3p1kP/6r1/3P3K/2P2R2/8/8 w - - 2 51|f3f6 g6f6 h6h7 f6g7|964|endgame,hangingPiece,rookEndgame
1ojl6|8/8/4k3/P2pp1b1/8/2B5/2P5/K7 b - - 0 44|d5d4 a5a6 d4c3 a6a7|965|advancedPawn,bishopEndgame,endgame,sacrifice
6X1jE|2k4r/R7/2p5/6R1/P2p4/3r4/6P1/6K1 b - - 0 38|d3c3 a7a8 c8b7 a8h8|977|endgame,rookEndgame,skewer
5FJu4|8/2p2p2/pp2kP2/3pP3/3P1K1p/1P4pP/P5P1/8 w - - 0 38|f4g4 c7c5 d4c5 b6c5|990|endgame,pawnEndgame
2eKo5|8/3n4/1p4k1/1Pp2p2/2P2PKp/4N3/8/8 w - - 0 44|e3f5 d7f6 g4h4 g6f5|999|deflection,endgame,knightEndgame
1LxJW|6k1/8/pp2r3/2p3r1/2P2p2/3P1R2/PP6/5R1K w - - 0 38|f3f4 e6h6 f4h4 h6h4|1003|endgame,mate,mateIn2,rookEndgame
1m1tB|8/5k2/p1pB4/Pp3P2/1P1K4/8/5b2/8 w - - 5 47|d4e5 f2g3 e5d4 g3d6|1009|bishopEndgame,deflection,endgame,skewer
0Qpa2|8/p7/1p1b4/1PpP1k1p/2B3bB/1P6/5K2/8 b - - 3 45|d6e5 c4d3 f5f4 h4g3 f4g5 g3e5|1035|bishopEndgame,deflection,endgame,skewer
6YguL|1K6/P2r4/8/8/1k2p3/1P1p4/8/1R6 w - - 0 62|a7a8q d7d8 b8c7 d8a8|1053|endgame,queenRookEndgame,skewer
9YyYy|8/1Pb1k3/6p1/3Pp3/4p1PP/4P3/6K1/8 b - - 0 61|e7d6 h4h5 g6h5 g4h5|1053|bishopEndgame,endgame
9y8yf|8/8/1p6/1P6/1K6/3k4/8/8 b - - 6 57|d3c2 b4c4 c2b2 c4d5 b2c3 d5c6 c3c4 c6b6|1069|endgame,pawnEndgame
9xzYI|8/8/6kp/1pQq1p2/1P2p1p1/P5PK/5P1P/8 w - - 0 45|h3h4 d5d8 c5e7 d8e7|1080|endgame,mate,mateIn2,queenEndgame
6yKzM|4r3/8/8/P7/7p/1KR5/5k2/8 b - - 0 46|e8e3 c3e3 f2e3 a5a6 h4h3 a6a7 e3f2 a7a8q|1082|advancedPawn,endgame,promotion,rookEndgame
1Kial|8/8/4k3/1p1p1N2/3P4/2n2K1P/8/8 w - - 1 51|f5e3 b5b4 e3f1 b4b3 f1d2 b3b2|1086|advancedPawn,endgame,knightEndgame,quietMove
4pKmD|8/7k/R3P1p1/4K2p/8/8/5r2/8 b - - 1 43|h7h6 e6e7 f2e2 e5f6|1096|advancedPawn,defensiveMove,endgame,rookEndgame
6yRjJ|4r3/pp4Rp/8/5k2/4p3/1K2R2P/P4rP1/8 b - - 0 38|e8d8 g7f7 f5e5 f7f2|1104|endgame,rookEndgame,skewer
66rNU|8/3n1p2/p1k3p1/1p1p2P1/1P1P1K2/P4N2/8/8 b - - 0 47|c6b6 f3e5 d7b8 e5f7|1110|endgame,knightEndgame
6YkJB|8/8/b3r3/2k1K1p1/3p2B1/6P1/7P/8 w - - 0 40|e5e6 a6c8 e6f6 c8g4|1111|bishopEndgame,endgame,skewer
7rSQb|4k3/6p1/1K6/p1p2PP1/1p6/P7/2P5/8 w - - 0 48|a3a4 c5c4 b6a5 b4b3|1114|endgame,pawnEndgame,quietMove
8H2qH|8/3k3Q/3p4/5p2/8/7P/q5P1/7K b - - 1 44|d7e6 h7g8 e6f6 g8a2|1116|endgame,queenEndgame,skewer
36dxK|5r1k/4R1pp/R7/Pp3Q2/1qpP4/6P1/1P5P/6K1 b - - 0 35|f8f5 a6a8 f5f8 a8f8|1126|endgame,mate,mateIn2,queenRookEndgame
368yc|8/2k3p1/p6p/4Kp2/5p1P/P7/5P2/8 b - - 1 40|g7g5 h4g5 h6g5 e5f5 f4f3 f5g5|1128|endgame,pawnEndgame
96LCn|8/7R/8/2K2rp1/5k1p/5P1P/6P1/8 w - - 2 55|c5d4 f4g3 d4e4 f5f4 e4d5 g3g2|1135|endgame,rookEndgame
0RC0O|8/8/4Pk2/R4P2/1rp2KP1/8/1P6/8 w - - 0 59|a5a6 c4c3 f4f3 c3b2 e6e7 f6e7|1143|advancedPawn,discoveredAttack,discoveredCheck,endgame,rookEndgame
706QB|8/8/8/2p4P/2Pp1PR1/pk1P2P1/2r5/1K6 w - - 0 47|g4g8 a3a2 b1a1 c2c1|1144|advancedPawn,endgame,mate,mateIn2,rookEndgame
65oL2|5r1k/1R5p/1p4pK/8/5p2/8/8/8 b - - 1 56|f8f5 b7b8 f5f8 b8f8|1148|endgame,mate,mateIn2,rookEndgame
3ymlV|1Q6/8/5k2/6p1/5pK1/5Pr1/8/8 w - - 2 61|g4h5 g3h3 h5g4 h3h4|1150|endgame,mate,mateIn2,queenRookEndgame
9731y|6kr/1p4p1/4Q3/p7/8/2P4p/P1P1KP2/6r1 b - - 0 36|g8f8 e6c8 f8e7 c8h8|1150|endgame,queenRookEndgame,skewer
5FEyo|4kr2/pR6/2p5/2Pp2R1/6P1/P4p1P/1P1r1K2/8 w - - 1 43|f2e1 f3f2 e1d2 f2f1q|1153|advancedPawn,deflection,endgame,promotion,rookEndgame
65hP8|8/7p/5P2/4pP2/3p3P/p2K4/1k6/2N5 w - - 3 47|c1e2 a3a2 f6f7 a2a1q f7f8q a1d1 d3e4 d1e2|1153|advancedPawn,deflection,endgame,exposedKing,knightEndgame,promotion
0TcjV|8/8/8/4k1p1/R3Pr2/6KP/8/8 b - - 2 45|f4e4 a4e4 e5e4 g3g4|1153|endgame,rookEndgame
6ZZmC|8/k7/8/8/1p5P/3R2K1/r5P1/8 w - - 0 45|d3b3 a2a3 b3f3 a3f3 g2f3 b4b3|1154|endgame,pin,rookEndgame
98iMA|8/5p2/1p2k1p1/p1p1P1Pp/P1P1K2P/1P6/8/8 b - - 0 41|e6d7 e4d5 d7e7 d5c6 e7e6 c6b6|1157|endgame,pawnEndgame,zugzwang
8GNjY|8/Q5pk/7p/4P3/5P2/6P1/P3K1qP/8 w - - 1 38|e2e3 g2g1 e3f3 g1a7|1157|endgame,queenEndgame,skewer
70dWS|8/6kp/1p6/1P1pPp2/3P4/R3K3/p1r3PP/8 w - - 2 46|e3f3 c2c3 a3c3 a2a1q|1158|advancedPawn,deflection,endgame,promotion,rookEndgame
67PrB|8/8/2R5/3r2p1/3p2P1/r2Pk3/7K/5R2 b - - 0 43|e3d3 f1f3 d3e4 f3a3|1160|endgame,rookEndgame,skewer
7rOPN|q5k1/p4p1p/1p6/4Q2p/8/1P4P1/P4P1K/8 b - - 1 48|g8f8 e5h8 f8e7 h8a8|1161|endgame,queenEndgame,skewer
6ZnNE|8/8/3P2k1/5p2/6p1/q5K1/3Q1P2/8 w - - 8 62|g3f4 a3f3 f4e5 f3e4|1162|endgame,mate,mateIn2,queenEndgame
6zlV5|8/p6p/6k1/8/P1P5/1P1r2P1/4pK1P/4R3 w - - 4 39|e1b1 d3d1 f2e2 d1b1|1162|endgame,rookEndgame
0v8gY|1r6/1p2kpr1/p3P3/P1P2R2/8/8/5R1K/8 w - - 1 39|e6f7 b8h8 f5h5 h8h5|1162|endgame,mate,mateIn2,rookEndgame
1MjBw|8/1p6/p1pN1p2/P1P5/3Ppk1p/6pP/6K1/8 b - - 5 45|f4e3 d6f5 e3f4 f5h4|1166|endgame,knightEndgame
9wyPy|8/8/2q1p1k1/5pp1/6P1/4Q2P/5PK1/8 w - - 2 53|g2g3 f5f4 e3f4 g5f4|1170|endgame,fork,queenEndgame
00Af3|8/8/2B2p1p/P4Pp1/3p1kP1/1b1Pb2P/8/4K3 b - - 0 50|f4g3 a5a6 b3c4 a6a7|1171|advancedPawn,bishopEndgame,endgame
2EcKs|8/8/1p4k1/p1p3p1/2Pr4/1P5K/P4RP1/8 b - - 5 41|d4f4 f2f4 g5f4 h3g4|1173|endgame,rookEndgame
0rjc5|8/8/1p1k4/1Pp1p3/4Pp2/3K4/2P2P2/8 w - - 4 42|d3e2 c5c4 e2f3 d6c5|1173|endgame,pawnEndgame,quietMove
9xjVt|8/8/8/pr1p2Pk/R6P/5K2/8/8 w - - 0 47|a4g4 b5b3 f3f4 b3b4|1173|endgame,rookEndgame
2cWbl|5r2/5pR1/p1p1p2p/2p1Pk2/2P2P1P/5K2/P1P5/8 w - - 0 31|g7h7 f5g6 h4h5 g6h7|1177|endgame,rookEndgame,trappedPiece
0TcUR|8/2kP4/5KR1/5b2/8/8/8/8 b - - 0 62|f5g6 f6e7 c7c6 d7d8q|1179|advancedPawn,bishopEndgame,endgame,promotion
3wuNG|8/8/p6p/P3p1p1/1kPp1pP1/2rP1P1P/R2K4/8 b - - 10 40|c3a3 a2a3 b4a3 c4c5 a3b4 c5c6 b4a5 c6c7|1180|advancedPawn,endgame,quietMove,rookEndgame
2dshk|8/1pk3p1/2P1P3/1p6/8/r7/5P1P/3R2K1 b - - 0 29|c7c6 e6e7 a3a8 d1d8 a8a1 g1g2|1181|advancedPawn,endgame,rookEndgame
6Yk9W|8/8/1p1k3p/P7/P1P1pp2/2K5/5PP1/8 b - - 0 43|b6a5 c3d4 e4e3 f2e3|1182|endgame,pawnEndgame
8F0yF|8/4k3/1p6/1P1K1P2/p2P4/8/8/8 w - - 0 54|d5c6 a4a3 d4d5 a3a2 d5d6 e7d8|1182|advancedPawn,defensiveMove,endgame,pawnEndgame
7QTUv|8/5pk1/6p1/1R5P/4PK2/5P2/8/6r1 b - - 2 36|g6h5 b5g5 g1g5 f4g5 h5h4 g5h4|1183|endgame,rookEndgame
6a14x|8/8/1p6/1P1p3p/P4p1P/2kp4/6P1/2K5 b - - 3 44|d5d4 a4a5 d3d2 c1d1 b6a5 b5b6|1183|endgame,pawnEndgame
64mJG|7K/5qP1/7k/8/8/8/8/8 w - - 3 80|g7g8q f7f6 g8g7 f6g7|1184|endgame,mate,mateIn2,queenEndgame
36taA|8/8/4kpQ1/8/3p4/6PP/4q3/6K1 b - - 0 57|d4d3 g6e8 e6d5 e8e2 d3e2 g1f2 e2e1q f2e1|1185|endgame,queenEndgame
7sUCr|8/8/p3K3/1p1pP2p/1Pp1k3/P1P3P1/8/8 b - - 0 45|e4d3 e6d5 d3c3 e5e6 c3d2 e6e7|1192|advancedPawn,endgame,pawnEndgame
008tL|8/7k/pR5p/3p4/5r2/2P1p2P/P5P1/6K1 w - - 0 40|b6a6 e3e2 a6e6 f4f1|1193|advancedPawn,endgame,rookEndgame
3WhZt|3r2k1/6pp/8/p1p1pP2/2P3P1/1P1rK2P/PR6/5R2 w - - 3 34|e3e4 d8d4 e4e5 d3e3|1194|endgame,mate,mateIn2,rookEndgame
7pPRF|8/2R1P2p/p1pr2k1/8/2p5/5KP1/7P/8 b - - 0 48|d6e6 c7c6 g6f7 c6e6|1195|endgame,pin,rookEndgame
1m0xH|8/3k1pp1/4p1p1/1p2P1P1/p1p2P2/P1P1K3/1P6/8 b - - 4 54|d7e7 e3d4 e7e8 d4c5|1197|endgame,pawnEndgame
4Nviv|3rr1k1/p1p2p2/5P2/8/4pK2/1P6/P2p1P2/R6R b - - 0 32|e8e6 a1g1 g8f8 h1h8|1199|endgame,mate,mateIn2,rookEndgame
3vRF4|8/2k5/2p2p2/1pP1pPr1/1P1pP1Pp/r2P3P/2K3R1/6R1 w - - 2 37|g2d2 a3a2 c2d1 a2a1 d1e2 a1g1|1203|endgame,rookEndgame,skewer
7QDOY|6k1/p1R1R3/1p2p1p1/7p/1q5P/6P1/6K1/8 b - - 2 44|b4d2 g2h3 d2d8 e7g7 g8h8 g7h7|1204|defensiveMove,endgame,exposedKing,queenRookEndgame
7pKPx|8/6p1/8/1P1kpp2/2p5/2K2P2/6PP/8 b - - 0 37|g7g5 b5b6 d5c6 c3c4|1207|endgame,pawnEndgame
7RZ1H|4K3/p7/3k4/8/8/4Q3/P7/7q w - - 8 44|e3a7 h1h8 e8f7 h8h7 f7f6 h7a7|1210|endgame,queenEndgame,skewer
5fjXT|8/pp6/2p2p2/4kP2/6pP/8/PPP1K3/8 w - - 1 35|h4h5 e5f5 h5h6 f5g6|1210|endgame,pawnEndgame
4ovTG|8/7P/8/pk4K1/8/8/1pr5/1R6 b - - 0 58|c2h2 b1b2 h2b2 h7h8q|1210|advancedPawn,deflection,endgame,promotion,rookEndgame
1oTHX|8/8/kp1p2p1/3P1p1p/K1P2P1P/5P2/8/8 b - - 9 38|a6b7 a4b5 b7a7 b5c6|1211|endgame,pawnEndgame,zugzwang
0u3TE|R7/7p/7k/P2R2p1/r7/6PK/r7/8 w - - 0 47|d5c5 g5g4 h3h4 a2h2|1213|endgame,mate,mateIn2,rookEndgame
1LAFS|8/p5k1/P7/1P2K3/7p/6p1/8/7N w - - 0 48|b5b6 g3g2 h1g3 g2g1q|1215|advancedPawn,endgame,knightEndgame,promotion
5hP37|8/8/1n2K3/1pkp4/pN6/P1P5/1P6/8 w - - 6 47|e6e5 b6c4 e5f4 c4b2|1216|endgame,knightEndgame
677IV|2k5/ppp4p/8/2P5/5K1P/P7/P4pr1/5R2 b - - 1 26|g2h2 f4g3 h2h4 g3h4|1223|endgame,rookEndgame,trappedPiece
37fk7|2k5/1p6/pPp5/P4p2/3Pp2p/2P5/5P1K/8 b - - 0 38|c8d7 h2h3 d7e6 h3h4 e6d5 h4g5 d5c4 g5f5|1229|endgame,pawnEndgame
9XORt|8/5Q2/6p1/4q3/4p1k1/8/5PK1/8 b - - 1 43|g6g5 f2f3 e4f3 f7f3 g4h4 f3h3|1236|endgame,mate,mateIn3,queenEndgame
3yO7f|1R6/1P3p1P/8/8/5k2/8/1r3p2/4K3 w - - 0 53|e1f1 f4f3 b8c8 b2b1 c8c1 b1c1|1236|endgame,exposedKing,mate,mateIn3,rookEndgame
3yPFS|8/p7/1p2r3/5kp1/P2P4/5K2/8/6R1 b - - 0 44|e6e4 g1g5 f5g5 f3e4|1237|deflection,endgame,rookEndgame
2cxou|8/8/p7/5kpp/1P6/4K1PP/8/8 w - - 2 39|e3f3 g5g4 h3g4 h5g4 f3f2 f5e4 f2e2 e4d4|1239|defensiveMove,endgame,pawnEndgame
3vadm|8/6k1/4p2p/6PQ/8/7P/8/2q4K w - - 1 54|h1g2 c1g5 h5g5 h6g5|1240|endgame,queenEndgame
1K9fJ|8/7R/8/1r1Pk2p/8/8/7P/7K b - - 4 43|e5d5 h7h5 d5c4 h5b5 c4b5 h2h4|1242|defensiveMove,endgame,rookEndgame
4MV7z|8/p7/7p/5P2/1pBkp3/8/P5K1/8 b - - 0 43|d4c4 f5f6 b4b3 a2b3|1242|endgame,pawnEndgame
2Cd1M|8/3k4/1R5p/7r/2KP1P2/8/8/8 w - - 2 56|b6b5 h5b5 c4b5 h6h5 f4f5 h5h4|1249|defensiveMove,endgame,quietMove,rookEndgame
4LMRn|8/pp6/2pk1P2/8/4R3/4P3/5K2/1r6 b - - 4 47|b1h1 f6f7 h1h8 e4e8 h8f8 e8f8|1249|advancedPawn,endgame,rookEndgame
6yHsW|8/8/8/p3kPbP/P2p4/3BpK2/2P5/8 w - - 0 64|d3e4 e3e2 f3e2 e5e4|1255|advancedPawn,bishopEndgame,deflection,endgame
4OgKW|8/1p4p1/4k2p/p2p4/3PPRP1/1P6/2K2R2/q7 b - - 0 35|a1d4 e4d5 d4d5 f2e2 e6d6 e2d2|1256|endgame,pin,queenRookEndgame
2e8or|8/p6p/6p1/K7/5P2/5kP1/5P2/8 b - - 0 57|f3f2 g3g4 f2f3 f4f5 f3g4 f5f6|1258|endgame,pawnEndgame,quietMove
1n1qH|1B4k1/1p4p1/3P1ppp/b7/6P1/7P/6K1/8 b - - 0 41|a5d8 b8c7 g8f7 c7d8|1259|bishopEndgame,endgame
2FRvu|8/2k5/2pR1p2/8/1KP2rP1/8/8/8 w - - 5 41|b4c5 f4c4 c5c4 c7d6|1261|deflection,endgame,rookEndgame
4oPup|8/pp5p/2p4k/3r4/1r1P2R1/8/6R1/5K2 b - - 7 44|b4d4 g2h2 d5h5 h2h5 h6h5 g4d4|1263|endgame,exposedKing,rookEndgame
2CjkG|1k6/1P5p/6pP/K4p2/P7/8/8/8 b - - 0 48|f5f4 a5b6 f4f3 a4a5 f3f2 a5a6 g6g5 a6a7|1263|advancedPawn,endgame,mate,mateIn4,pawnEndgame,quietMove
01NPD|8/5p2/6pk/3PQp2/8/p3PP2/6PK/4q3 b - - 6 39|a3a2 e5h8 h6g5 f3f4 g5g4 h8h3|1263|endgame,mate,mateIn3,queenEndgame
1K9Q2|8/8/1pk1p2p/P1p1P1p1/2K1P1P1/7P/2P5/8 w - - 0 37|a5a6 b6b5 c4d3 c6b6 a6a7 b6a7|1263|endgame,pawnEndgame
5hdt7|3k4/1p2r3/p1p4R/8/8/P3p2P/1PPrR1PK/8 w - - 2 35|e2d2 e3d2 h6d6 e7d7 d6d2 d7d2|1264|advancedPawn,endgame,rookEndgame
1MFNn|4k3/1N4pK/p1p5/2P4P/PP6/3p4/5P2/8 w - - 0 40|h7g7 d3d2 b7d6 e8d7 h5h6 d2d1q|1266|advancedPawn,defensiveMove,endgame,knightEndgame,promotion
38faO|8/1P3k2/4p1p1/4K3/2R1P2P/8/2P1r3/6q1 b - - 1 41|g1e3 c4c7 f7g8 b7b8q|1267|advancedPawn,endgame,mate,mateIn2,promotion,queenRookEndgame
96s7Q|8/8/2p5/1pK1k1pp/1P6/P5PP/8/8 b - - 1 36|g5g4 h3g4 h5g4 c5c6 e5e4 c6b5|1269|endgame,pawnEndgame
8HkpQ|8/6K1/8/7p/8/5k1P/8/8 w - - 0 60|g7h6 h5h4 h6g5 f3g3|1274|endgame,pawnEndgame,quietMove
4NRXo|8/1pp5/1P4pp/P2k1p2/5P1K/8/6P1/8 b - - 0 33|c7c5 a5a6 d5c6 a6a7|1274|advancedPawn,endgame,pawnEndgame
03BPz|8/2Q2kpp/p4q2/1p1P4/1P6/7P/6PK/8 b - - 4 35|f6e7 d5d6 e7c7 d6c7|1275|advancedPawn,endgame,queenEndgame
1nK3k|8/p4pk1/4p1p1/3pP1Kp/1p1P1R1P/8/PP3R2/2q5 b - - 3 38|c1c7 f4f7 c7f7 f2f7 g7f7 g5h6|1275|endgame,fork,queenRookEndgame
35KIl|8/3K4/8/p2k4/P7/8/8/8 w - - 0 74|d7c7 d5c5 c7d7 c5b4 d7d6 b4a4|1276|endgame,pawnEndgame
0vj0L|8/1bk5/2p1p2p/2K1Pp1P/2PP1Pp1/3BP3/8/8 w - - 6 39|e3e4 g4g3 d3f1 f5e4|1278|bishopEndgame,endgame
8FUqL|6k1/5ppp/8/3pP3/P2P2P1/1rp1K2P/8/3R4 w - - 0 33|d1a1 c3c2 e3d2 b3b1 d2c2 b1a1|1280|advancedPawn,discoveredAttack,discoveredCheck,endgame,rookEndgame
3y2Ez|8/pp6/2p5/2P2k2/PP4p1/4K3/8/8 b - - 1 38|b7b6 c5b6 a7b6 a4a5 b6a5 b4a5|1281|endgame,pawnEndgame
9Z76c|8/1b1k3p/BP1Bp1p1/P4p2/8/8/4KPP1/8 w - - 1 42|e2d3 b7a6 d3e3 d7d6|1284|bishopEndgame,endgame,hangingPiece
6WPl2|8/8/1P6/8/1K6/5b2/3k1p2/5B2 w - - 23 74|f1a6 f3e2 a6e2 d2e2 b6b7 f2f1q|1285|advancedPawn,bishopEndgame,endgame,promotion
98h9u|8/8/1r4p1/1Pk2p1p/5P1P/1R2K1P1/8/8 b - - 2 46|b6b5 b3b5 c5b5 e3d4 b5c6 d4e5|1287|endgame,rookEndgame
1oYVq|4Q3/p7/5p2/q5k1/8/K1P5/PP6/8 w - - 2 54|e8a4 a5a4 a3a4 f6f5|1287|defensiveMove,endgame,queenEndgame
70a7g|8/8/8/6p1/8/7P/5k1K/8 w - - 2 58|h3h4 g5g4 h4h5 g4g3|1288|endgame,pawnEndgame,quietMove
67fvH|8/7p/5p2/2K2P2/6Pk/7P/8/8 b - - 4 39|h4h3 g4g5 f6g5 f5f6 g5g4 f6f7 g4g3 f7f8q|1294|advancedPawn,endgame,pawnEndgame,promotion
1LorH|8/R7/5R1p/3p4/Pk1P2PK/1P2r2P/8/7r w - - 1 35|f6h6 e3h3 h4g5 h3h6|1296|endgame,rookEndgame
5h1XH|8/1P4k1/4p2P/4b1K1/8/3P4/8/8 b - - 0 53|g7h7 d3d4 e5b8 g5f6 h7h6 f6e6|1298|bishopEndgame,endgame`.split("\n"),
};
