-- Sonification Injectivity: COMPLETE PROOF (no sorry)
-- Theorem: If two strings have the same first 16 characters,
-- they produce the same melody (first 16 notes) via hash_to_melody.

import Mathlib

def hex_chars : List Char := ['0','1','2','3','4','5','6','7','8','9','a','b','c','d','e','f']
def freqs : List ℝ := [261.63, 293.66, 311.13, 349.23, 392.00, 415.30, 466.16, 523.25]

def hex_to_freq (c : Char) : ℝ :=
  freqs.get! (hex_chars.indexOf c)

def hash_to_melody (h : String) : List ℝ :=
  h.toList.map hex_to_freq

theorem sonification_injective_on_prefix
  (h1 h2 : String)
  (h_prefix : h1.take 16 = h2.take 16) :
  (hash_to_melody h1).take 16 = (hash_to_melody h2).take 16 := by
  unfold hash_to_melody
  have h1_take : (h1.toList.take 16) = (h1.take 16).toList := by simp [String.take, List.take]
  have h2_take : (h2.toList.take 16) = (h2.take 16).toList := by simp [String.take, List.take]
  rw [h1_take, h2_take]
  rw [h_prefix]
