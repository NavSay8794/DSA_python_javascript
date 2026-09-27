user_days= int(input("Please Enter how many days before your birthday: "))

weeks = int(user_days / 7)
remaining_days = user_days % 7

print(f"You have {weeks} weeks amd {remaining_days} days to go before your birthday")